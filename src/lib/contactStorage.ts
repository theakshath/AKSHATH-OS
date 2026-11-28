import fs from "fs";
import path from "path";
import crypto from "crypto";
import { ContactMessage } from "@/types/contact";

const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join("/tmp", ".data")
    : path.join(process.cwd(), ".data");
const STORAGE_FILE = path.join(DATA_DIR, "contact-messages.json");

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_MESSAGES_PER_WINDOW = 5;

// In-memory duplicate submission & in-flight lock
const inFlightKeys = new Set<string>();
const recentSubmissionHashes = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

export function getSubmissionSignature(email: string, subject: string, message: string): string {
  return crypto
    .createHash("sha256")
    .update(`${email.toLowerCase().trim()}|${subject.trim()}|${message.trim()}`)
    .digest("hex");
}

export function acquireSubmissionLock(signature: string): { ok: boolean; reason?: string } {
  const now = Date.now();
  // Prune expired signatures
  for (const [key, ts] of recentSubmissionHashes.entries()) {
    if (now - ts > DUPLICATE_WINDOW_MS) {
      recentSubmissionHashes.delete(key);
    }
  }

  if (inFlightKeys.has(signature) || recentSubmissionHashes.has(signature)) {
    return { ok: false, reason: "DUPLICATE_SUBMISSION" };
  }

  inFlightKeys.add(signature);
  return { ok: true };
}

export function releaseSubmissionLock(signature: string, markDelivered: boolean): void {
  inFlightKeys.delete(signature);
  if (markDelivered) {
    recentSubmissionHashes.set(signature, Date.now());
  }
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
 * Read all contact messages (Admin / Server-side only)
 */
export function getAllMessages(): ContactMessage[] {
  try {
    ensureStorage();
    const data = fs.readFileSync(STORAGE_FILE, "utf-8");
    return JSON.parse(data) as ContactMessage[];
  } catch (err) {
    console.error("Failed to read contact messages:", err);
    return [];
  }
}

/**
 * Save a new contact message atomically
 */
export async function saveContactMessage(
  message: Omit<ContactMessage, "id" | "createdAt" | "status">
): Promise<ContactMessage> {
  ensureStorage();

  const id = `msg_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
  const newRecord: ContactMessage = {
    ...message,
    id,
    createdAt: new Date().toISOString(),
    status: "unread",
  };

  const currentList = getAllMessages();
  currentList.unshift(newRecord);

  // Atomic write via temp file
  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);

  return newRecord;
}

/**
 * Update message status (Admin only)
 */
export function updateMessageStatus(
  id: string,
  status: ContactMessage["status"]
): boolean {
  ensureStorage();
  const currentList = getAllMessages();
  const target = currentList.find((m) => m.id === id);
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

  if (recent.length >= MAX_MESSAGES_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  rateLimitMap.set(ip, recent);
  return { allowed: true, remaining: MAX_MESSAGES_PER_WINDOW - recent.length };
}

/**
 * Sanitize plain string input against XSS
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .trim();
}
