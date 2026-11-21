import { NextRequest, NextResponse } from "next/server";
import {
  saveContactMessage,
  checkRateLimit,
  sanitizeString,
} from "@/lib/contactStorage";
import { ContactFormValues } from "@/types/contact";
import { sendContactMessageEmail, buildContactMailto } from "@/lib/emailService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limiting check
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

    // 2. Parse payload
    const body = (await req.json()) as ContactFormValues;

    // 3. Honeypot check
    if (body.honeypot && body.honeypot.trim() !== "") {
      return NextResponse.json(
        { success: true, message: "Message dispatched." },
        { status: 200 }
      );
    }

    // 4. Server-Side Validations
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

    // 5. Save message reliably to server storage
    const newRecord = await saveContactMessage({
      name,
      email,
      subject,
      message,
    });

    // 6. Attempt direct email delivery to Akshath CH (akshathch567@gmail.com)
    const emailResult = await sendContactMessageEmail(newRecord);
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
        mailtoUrl,
        message: emailResult.sent
          ? "Your message has been securely delivered to Akshath CH (akshathch567@gmail.com)."
          : "Your message has been securely recorded to the AKSHATH.OS communication terminal.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An internal server error occurred while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "active",
    channel: "AKSHATH.OS // DIRECT_MESSAGE_RELAY",
    directEmail: "akshathch567@gmail.com",
    responseTime: "< 24 Hours",
    telemetry: {
      rateLimitWindow: "15 minutes",
      maxSubmissionsPerWindow: 5,
      encryption: "Server-side isolate",
    },
  });
}
