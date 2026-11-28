import fs from "fs";
import path from "path";
import crypto from "crypto";
import { CollaborationSubmission, CollaborationCategoryId } from "@/types/collaboration";

const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join("/tmp", ".data")
    : path.join(process.cwd(), ".data");
const STORAGE_FILE = path.join(DATA_DIR, "collaboration-submissions.json");

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

// Valid categories whitelist
export const VALID_CATEGORIES = [
  "Start a Project",
  "Find a Teammate",
  "Hackathon Collaboration",
  "Open Source Collaboration",
  "Internship Opportunities",
] as const;

export function mapCategoryToId(category: string): CollaborationCategoryId {
  const norm = category.toLowerCase().trim();
  if (norm.includes("start")) return "start-project";
  if (norm.includes("teammate")) return "find-teammate";
  if (norm.includes("hackathon")) return "hackathon";
  if (norm.includes("open source")) return "open-source";
  return "internship";
}

/**
 * Ensure storage directory and file exist
 */
function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

/**
 * Read all submissions (Server-side / Admin only)
 */
export function getAllSubmissions(): CollaborationSubmission[] {
  try {
    ensureStorage();
    const data = fs.readFileSync(STORAGE_FILE, "utf-8");
    return JSON.parse(data) as CollaborationSubmission[];
  } catch (err) {
    console.error("Failed to read collaboration submissions:", err);
    return [];
  }
}

/**
 * Save a new submission atomically
 */
export async function saveSubmission(
  submission: Omit<CollaborationSubmission, "id" | "createdAt" | "status">
): Promise<CollaborationSubmission> {
  ensureStorage();

  const id = `collab_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
  const newRecord: CollaborationSubmission = {
    ...submission,
    id,
    createdAt: new Date().toISOString(),
    status: "new",
  };

  const currentList = getAllSubmissions();
  currentList.unshift(newRecord);

  // Atomic write via temp file
  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);

  // Optional: If Supabase credentials exist, mirror to Supabase
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      await fetch(`${process.env.SUPABASE_URL}/rest/v1/collaboration_submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(newRecord),
      });
    } catch (e) {
      console.warn("Optional Supabase mirror skipped:", e);
    }
  }

  return newRecord;
}

/**
 * Update submission status (Admin only)
 */
export function updateSubmissionStatus(
  id: string,
  status: CollaborationSubmission["status"]
): boolean {
  ensureStorage();
  const currentList = getAllSubmissions();
  const target = currentList.find((s) => s.id === id);
  if (!target) return false;

  target.status = status;
  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);
  return true;
}

/**
 * Rate limiting check
 */
export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];

  // Filter timestamps within current window
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  rateLimitMap.set(ip, recent);
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - recent.length };
}

/**
 * Sanitize plain string input against XSS
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/<[^>]*>/g, "") // strip html tags
    .trim();
}
