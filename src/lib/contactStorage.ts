import fs from "fs";
import path from "path";
import crypto from "crypto";
import { ContactMessage } from "@/types/contact";

const DATA_DIR = path.join(process.cwd(), ".data");
const STORAGE_FILE = path.join(DATA_DIR, "contact-messages.json");

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_MESSAGES_PER_WINDOW = 5;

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

  // Optional: If Resend API key is configured, forward message via email
  if (process.env.RESEND_API_KEY && process.env.CONTACT_FORWARD_EMAIL) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "AKSHATH.OS <onboarding@resend.dev>",
          to: process.env.CONTACT_FORWARD_EMAIL,
          subject: `[AKSHATH.OS Contact] ${newRecord.subject}`,
          text: `From: ${newRecord.name} (${newRecord.email})\n\n${newRecord.message}\n\nID: ${newRecord.id}`,
        }),
      });
    } catch (e) {
      console.warn("Optional email forward skipped:", e);
    }
  }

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
