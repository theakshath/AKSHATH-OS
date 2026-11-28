import { NextRequest, NextResponse } from "next/server";
import {
  saveContactMessage,
  checkRateLimit,
  sanitizeString,
  getSubmissionSignature,
  acquireSubmissionLock,
  releaseSubmissionLock,
} from "@/lib/contactStorage";
import { ContactFormValues } from "@/types/contact";
import { sendContactMessageEmail, buildContactMailto } from "@/lib/emailService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let lockSignature: string | null = null;
  let delivered = false;

  try {
    // 1. Parse payload
    const body = (await req.json()) as ContactFormValues;

    // 2. Honeypot check
    if (body.honeypot && body.honeypot.trim() !== "") {
      return NextResponse.json(
        { success: true, message: "Message dispatched." },
        { status: 200 }
      );
    }

    // 3. Server-Side Validations
    const name = sanitizeString(body.name || "");
    const email = sanitizeString(body.email || "");
    const subject = sanitizeString(body.subject || "");
    const message = sanitizeString(body.message || "");

    const errors: Record<string, string> = {};

    if (!name || name.length < 2 || name.length > 100) {
      errors.name = "Name must be between 2 and 100 characters.";
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 120) {
      errors.email = "Please provide a valid email address.";
    }

    if (!subject || subject.length < 3 || subject.length > 150) {
      errors.subject = "Subject must be between 3 and 150 characters.";
    }

    if (!message || message.length < 15 || message.length > 3000) {
      errors.message = "Message must be between 15 and 3,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please review the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    // 4. Duplicate submission guard (prevents double-clicks and rapid identical resends)
    const signature = getSubmissionSignature(email, subject, message);
    const lock = acquireSubmissionLock(signature);
    if (!lock.ok) {
      return NextResponse.json(
        {
          success: false,
          error: "This message was already transmitted recently. Please wait before sending it again.",
        },
        { status: 409 }
      );
    }
    lockSignature = signature;

    // 5. Rate limiting check
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Please wait 15 minutes before transmitting another message.",
        },
        { status: 429 }
      );
    }

    // 6. Persist contact message to server storage (Supabase / local fallback) first
    const newRecord = await saveContactMessage({
      name,
      email,
      subject,
      message,
    });
    delivered = true;

    // 7. Attempt optional email notification (must not fail a saved message)
    let emailResult: {
      sent: boolean;
      provider?: string;
      providerId?: string;
      reason?: string;
    } = { sent: false };
    try {
      emailResult = await sendContactMessageEmail({
        id: newRecord.id,
        createdAt: newRecord.createdAt,
        name,
        email,
        subject,
        message,
      });
    } catch (emailErr) {
      console.error("Contact email dispatch failed after DB save:", emailErr);
      emailResult = { sent: false, reason: "EMAIL_DISPATCH_EXCEPTION" };
    }

    const mailtoUrl = buildContactMailto({
      name,
      email,
      subject,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        messageId: newRecord.id,
        createdAt: newRecord.createdAt,
        emailDispatched: emailResult.sent,
        emailReason: emailResult.reason,
        provider: emailResult.provider,
        providerId: emailResult.providerId,
        mailtoUrl,
        message: emailResult.sent
          ? "Your message has been saved and delivered to Akshath CH's Zoho Mail inbox."
          : "Your message has been securely saved to the AKSHATH.OS inbox.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        emailDispatched: false,
        error: "An internal server error occurred while sending your message. Please try again.",
      },
      { status: 500 }
    );
  } finally {
    if (lockSignature) {
      releaseSubmissionLock(lockSignature, delivered);
    }
  }
}

export async function GET() {
  return NextResponse.json({
    status: "active",
    channel: "AKSHATH.OS // DIRECT_MESSAGE_RELAY",
    directEmail: "akshathchdev876@zohomail.in",
    responseTime: "< 24 Hours",
    telemetry: {
      rateLimitWindow: "15 minutes",
      maxSubmissionsPerWindow: 5,
      encryption: "Server-side isolate",
    },
  });
}
