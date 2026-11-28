import fs from "fs";
import path from "path";
import crypto from "crypto";
import { CollaborationSubmission, CollaborationCategoryId } from "@/types/collaboration";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join("/tmp", ".data")
    : path.join(process.cwd(), ".data");
const STORAGE_FILE = path.join(DATA_DIR, "collaboration-submissions.json");

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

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

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

function mapRowToSubmission(row: Record<string, unknown>): CollaborationSubmission {
  return {
    id: String(row.id),
    createdAt: String(row.created_at),
    fullName: String(row.full_name),
    email: String(row.email),
    category: String(row.category),
    categoryId: row.category_id as CollaborationCategoryId,
    projectTitle: String(row.project_title),
    description: String(row.description),
    requiredSkills: String(row.required_skills),
    expectedTimeline: String(row.expected_timeline),
    portfolioUrl: row.portfolio_url ? String(row.portfolio_url) : undefined,
    status: (row.status as CollaborationSubmission["status"]) || "new",
    ipHash: row.ip_hash ? String(row.ip_hash) : undefined,
  };
}

function readLocalSubmissions(): CollaborationSubmission[] {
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
 * Read all submissions (Server-side / Admin only)
 */
export async function getAllSubmissions(): Promise<CollaborationSubmission[]> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("collaboration_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(
        `Supabase collaboration_submissions read failed: ${error.message}`
      );
    }
    return (data || []).map((row) =>
      mapRowToSubmission(row as Record<string, unknown>)
    );
  }

  return readLocalSubmissions();
}

/**
 * Save a new submission atomically (Supabase primary, local JSON fallback when unconfigured)
 */
export async function saveSubmission(
  submission: Omit<CollaborationSubmission, "id" | "createdAt" | "status">
): Promise<CollaborationSubmission> {
  const id = `collab_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
  const createdAt = new Date().toISOString();
  const newRecord: CollaborationSubmission = {
    ...submission,
    id,
    createdAt,
    status: "new",
  };

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from("collaboration_submissions").insert({
      id: newRecord.id,
      created_at: newRecord.createdAt,
      full_name: newRecord.fullName,
      email: newRecord.email,
      category: newRecord.category,
      category_id: newRecord.categoryId,
      project_title: newRecord.projectTitle,
      description: newRecord.description,
      required_skills: newRecord.requiredSkills,
      expected_timeline: newRecord.expectedTimeline,
      portfolio_url: newRecord.portfolioUrl || null,
      status: newRecord.status,
      ip_hash: newRecord.ipHash || null,
    });

    if (error) {
      throw new Error(
        `Supabase collaboration_submissions insert failed: ${error.message}`
      );
    }
    return newRecord;
  }

  ensureStorage();
  const currentList = readLocalSubmissions();
  currentList.unshift(newRecord);

  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);

  return newRecord;
}

/**
 * Update submission status (Admin only)
 */
export async function updateSubmissionStatus(
  id: string,
  status: CollaborationSubmission["status"]
): Promise<boolean> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("collaboration_submissions")
      .update({ status })
      .eq("id", id)
      .select("id");

    if (error) {
      throw new Error(
        `Supabase collaboration_submissions update failed: ${error.message}`
      );
    }
    return Boolean(data && data.length > 0);
  }

  ensureStorage();
  const currentList = readLocalSubmissions();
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
    .replace(/<[^>]*>/g, "")
    .trim();
}
