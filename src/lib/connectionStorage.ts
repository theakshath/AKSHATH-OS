import fs from "fs";
import path from "path";
import crypto from "crypto";
import {
  ConnectionAttachmentMeta,
  ConnectionInquiryRecord,
  ConnectionModeId,
  InquiryStatus,
} from "@/types/connection";
import { getSupabaseServerClient } from "@/lib/supabaseServer";

const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join("/tmp", ".data")
    : path.join(process.cwd(), ".data");
const STORAGE_FILE = path.join(DATA_DIR, "connection-inquiries.json");
const ATTACHMENTS_DIR = path.join(DATA_DIR, "attachments");

// Rate limiting: max 5 submissions per 15 minutes per IP
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;

// Duplicate prevention: in-flight + 5 minute signature memory
const inFlightSignatures = new Set<string>();
const recentSignatures = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

export const ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "text/plain",
  "text/markdown",
]);

export const ALLOWED_ATTACHMENT_EXTENSIONS = new Set([
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".txt",
  ".md",
]);

export const MAX_ATTACHMENT_SIZE = 2 * 1024 * 1024; // 2 MB

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ATTACHMENTS_DIR)) {
    fs.mkdirSync(ATTACHMENTS_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

function mapRowToInquiry(row: Record<string, unknown>): ConnectionInquiryRecord {
  return {
    id: String(row.id),
    createdAt: String(row.created_at),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
    mode: row.mode as ConnectionModeId,
    modeTitle: String(row.mode_title),
    fullName: String(row.full_name),
    email: String(row.email),
    primaryTitle: String(row.primary_title),
    summaryBody: String(row.summary_body),
    details:
      (row.details as Record<string, string>) || {},
    attachment:
      (row.attachment as ConnectionAttachmentMeta | undefined) || undefined,
    status: (row.status as InquiryStatus) || "new",
    privateNotes:
      typeof row.private_notes === "string" ? row.private_notes : undefined,
  };
}

function readLocalInquiries(): ConnectionInquiryRecord[] {
  try {
    ensureStorage();
    const raw = fs.readFileSync(STORAGE_FILE, "utf-8");
    return JSON.parse(raw) as ConnectionInquiryRecord[];
  } catch (err) {
    console.error("Failed to read local connection inquiries:", err);
    return [];
  }
}

export function sanitizeInput(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

export function getInquirySignature(
  mode: ConnectionModeId,
  email: string,
  primaryTitle: string,
  summaryBody: string
): string {
  return crypto
    .createHash("sha256")
    .update(
      `${mode}|${email.toLowerCase().trim()}|${primaryTitle.trim()}|${summaryBody.trim()}`
    )
    .digest("hex");
}

export async function acquireInquiryLock(
  signature: string,
  meta?: {
    mode: ConnectionModeId;
    email: string;
    primaryTitle: string;
    summaryBody: string;
  }
): Promise<boolean> {
  const now = Date.now();
  for (const [key, ts] of recentSignatures.entries()) {
    if (now - ts > DUPLICATE_WINDOW_MS) {
      recentSignatures.delete(key);
    }
  }

  if (inFlightSignatures.has(signature) || recentSignatures.has(signature)) {
    return false;
  }

  if (meta) {
    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        const cutoff = new Date(now - DUPLICATE_WINDOW_MS).toISOString();
        const { data } = await supabase
          .from("connection_inquiries")
          .select("id")
          .eq("mode", meta.mode)
          .ilike("email", meta.email.trim())
          .eq("primary_title", meta.primaryTitle.trim())
          .eq("summary_body", meta.summaryBody.trim())
          .gte("created_at", cutoff)
          .limit(1);

        if (data && data.length > 0) {
          recentSignatures.set(signature, now);
          return false;
        }
      } catch {
        // Fallback to in-memory lock if dedup query fails transiently
      }
    } else {
      try {
        const existing = readLocalInquiries();
        const recentMatch = existing.some((item) => {
          const age = now - new Date(item.createdAt).getTime();
          return (
            age >= 0 &&
            age < DUPLICATE_WINDOW_MS &&
            item.mode === meta.mode &&
            item.email.toLowerCase().trim() === meta.email.toLowerCase().trim() &&
            item.primaryTitle.trim() === meta.primaryTitle.trim() &&
            item.summaryBody.trim() === meta.summaryBody.trim()
          );
        });
        if (recentMatch) {
          recentSignatures.set(signature, now);
          return false;
        }
      } catch {
        // Ignore read errors during lock check
      }
    }
  }

  inFlightSignatures.add(signature);
  return true;
}

export function releaseInquiryLock(
  signature: string,
  markPersisted: boolean
): void {
  inFlightSignatures.delete(signature);
  if (markPersisted) {
    recentSignatures.set(signature, Date.now());
  }
}

export function checkConnectionRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  rateLimitMap.set(ip, recent);
  return { allowed: true, remaining: MAX_SUBMISSIONS_PER_WINDOW - recent.length };
}

export function saveSecureAttachment(
  fileBuffer: Buffer,
  originalName: string,
  mimeType: string
): ConnectionAttachmentMeta {
  ensureStorage();
  const ext = path.extname(originalName).toLowerCase();
  const safeBase = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 40);
  const storedName = `att_${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeBase || "file"}${ext}`;
  const targetPath = path.join(ATTACHMENTS_DIR, storedName);

  fs.writeFileSync(targetPath, fileBuffer);

  return {
    originalName: path.basename(originalName),
    storedName,
    mimeType,
    size: fileBuffer.length,
  };
}

export function getAttachmentPath(storedName: string): string | null {
  const sanitized = path.basename(storedName);
  if (sanitized !== storedName || sanitized.includes("..")) {
    return null;
  }
  const fullPath = path.join(ATTACHMENTS_DIR, sanitized);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  return fullPath;
}

export async function getAllConnectionInquiries(): Promise<
  ConnectionInquiryRecord[]
> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("connection_inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(`Supabase connection_inquiries read failed: ${error.message}`);
    }
    return (data || []).map((row) =>
      mapRowToInquiry(row as Record<string, unknown>)
    );
  }

  return readLocalInquiries();
}

export async function saveConnectionInquiry(
  inquiry: Omit<ConnectionInquiryRecord, "id" | "createdAt" | "status">
): Promise<ConnectionInquiryRecord> {
  const id = `conn_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
  const createdAt = new Date().toISOString();
  const newRecord: ConnectionInquiryRecord = {
    ...inquiry,
    id,
    createdAt,
    status: "new",
  };

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from("connection_inquiries").insert({
      id: newRecord.id,
      created_at: newRecord.createdAt,
      mode: newRecord.mode,
      mode_title: newRecord.modeTitle,
      full_name: newRecord.fullName,
      email: newRecord.email,
      primary_title: newRecord.primaryTitle,
      summary_body: newRecord.summaryBody,
      details: newRecord.details,
      attachment: newRecord.attachment || null,
      status: newRecord.status,
      private_notes: newRecord.privateNotes || null,
    });

    if (error) {
      throw new Error(`Supabase connection_inquiries insert failed: ${error.message}`);
    }
    return newRecord;
  }

  ensureStorage();
  const currentList = readLocalInquiries();
  currentList.unshift(newRecord);

  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}_${crypto.randomBytes(2).toString("hex")}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);

  return newRecord;
}

export async function updateConnectionInquiry(
  id: string,
  updates: { status?: InquiryStatus; privateNotes?: string }
): Promise<ConnectionInquiryRecord | null> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const patchPayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (updates.status) {
      patchPayload.status = updates.status;
    }
    if (typeof updates.privateNotes === "string") {
      patchPayload.private_notes = sanitizeInput(updates.privateNotes).slice(
        0,
        2000
      );
    }

    const { data, error } = await supabase
      .from("connection_inquiries")
      .update(patchPayload)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase connection_inquiries update failed: ${error.message}`);
    }
    if (!data) return null;
    return mapRowToInquiry(data as Record<string, unknown>);
  }

  ensureStorage();
  const currentList = readLocalInquiries();
  const target = currentList.find((item) => item.id === id);
  if (!target) return null;

  if (updates.status) {
    target.status = updates.status;
  }
  if (typeof updates.privateNotes === "string") {
    target.privateNotes = sanitizeInput(updates.privateNotes).slice(0, 2000);
  }
  target.updatedAt = new Date().toISOString();

  const tempFile = `${STORAGE_FILE}.tmp.${Date.now()}_${crypto.randomBytes(2).toString("hex")}`;
  fs.writeFileSync(tempFile, JSON.stringify(currentList, null, 2), "utf-8");
  fs.renameSync(tempFile, STORAGE_FILE);

  return target;
}
