import { NextRequest, NextResponse } from "next/server";
import {
  saveSubmission,
  checkRateLimit,
  sanitizeString,
  VALID_CATEGORIES,
  mapCategoryToId,
} from "@/lib/collaborationStorage";
import { CollaborationFormValues } from "@/types/collaboration";
import { sendCollaborationEmail, buildCollaborationMailto } from "@/lib/emailService";

// Basic email regex (RFC 5322 compatible)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_REGEX = /^https?:\/\/.+/i;

export async function POST(req: NextRequest) {
  try {
    // 1. IP extraction for rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Please wait 10 minutes before submitting another proposal.",
        },
        { status: 429 }
      );
    }

    // 2. Parse payload
    const body = (await req.json()) as CollaborationFormValues;

    // 3. Honeypot check for spam bots
    if (body.honeypot && body.honeypot.trim() !== "") {
      // Silently discard spam without informing bot
      return NextResponse.json(
        { success: true, message: "Proposal processed." },
        { status: 200 }
      );
    }

    // 4. Server-Side Validations
    const fullName = sanitizeString(body.fullName || "");
    const email = sanitizeString(body.email || "");
    const category = sanitizeString(body.category || "");
    const projectTitle = sanitizeString(body.projectTitle || "");
    const description = sanitizeString(body.description || "");
    const requiredSkills = sanitizeString(body.requiredSkills || "");
    const expectedTimeline = sanitizeString(body.expectedTimeline || "");
    const portfolioUrl = body.portfolioUrl ? sanitizeString(body.portfolioUrl) : undefined;

    const errors: Record<string, string> = {};

    if (!fullName || fullName.length < 2 || fullName.length > 100) {
      errors.fullName = "Full name must be between 2 and 100 characters.";
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 120) {
      errors.email = "Please provide a valid email address.";
    }

    if (!category || !VALID_CATEGORIES.includes(category as any)) {
      errors.category = `Invalid category. Please select from: ${VALID_CATEGORIES.join(", ")}.`;
    }

    if (!projectTitle || projectTitle.length < 3 || projectTitle.length > 150) {
      errors.projectTitle = "Project title must be between 3 and 150 characters.";
    }

    if (!description || description.length < 15 || description.length > 3000) {
      errors.description = "Description must be between 15 and 3,000 characters.";
    }

    if (!requiredSkills || requiredSkills.length < 2 || requiredSkills.length > 300) {
      errors.requiredSkills = "Please specify required skills or technologies (max 300 chars).";
    }

    if (!expectedTimeline || expectedTimeline.length < 2 || expectedTimeline.length > 100) {
      errors.expectedTimeline = "Please specify an expected timeline or target sprint.";
    }

    if (portfolioUrl && !URL_REGEX.test(portfolioUrl)) {
      errors.portfolioUrl = "Portfolio / GitHub URL must begin with http:// or https://";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please review your submission details.",
          errors,
        },
        { status: 400 }
      );
    }

    // 5. Save submission securely on server
    const categoryId = mapCategoryToId(category);
    const newRecord = await saveSubmission({
      fullName,
      email,
      category,
      categoryId,
      projectTitle,
      description,
      requiredSkills,
      expectedTimeline,
      portfolioUrl,
    });

    // 6. Attempt direct email delivery to Akshath CH (akshathchdev876@zohomail.in)
    let emailResult: { sent: boolean; reason?: string } = { sent: false };
    try {
      emailResult = await sendCollaborationEmail(newRecord);
    } catch (emailErr) {
      console.error("Collaboration email dispatch failed after DB save:", emailErr);
      emailResult = { sent: false, reason: "EMAIL_DISPATCH_EXCEPTION" };
    }
    const mailtoUrl = buildCollaborationMailto({
      fullName,
      email,
      category,
      projectTitle,
      description,
      requiredSkills,
      expectedTimeline,
      portfolioUrl,
    });

    return NextResponse.json(
      {
        success: true,
        submissionId: newRecord.id,
        createdAt: newRecord.createdAt,
        emailDispatched: emailResult.sent,
        emailReason: emailResult.reason,
        mailtoUrl,
        message: emailResult.sent
          ? "Your collaboration proposal has been securely logged and forwarded to Akshath CH (akshathchdev876@zohomail.in)."
          : "Your collaboration proposal has been securely saved to the AKSHATH.OS registry.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Collaboration API submission error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An internal server error occurred while processing your proposal. Please try again.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "active",
    channel: "AKSHATH.OS // COLLABORATION_DISPATCH_PORT",
    acceptingProposals: true,
    categoriesCount: VALID_CATEGORIES.length,
    categories: VALID_CATEGORIES,
    telemetry: {
      rateLimitWindow: "10 minutes",
      maxSubmissionsPerWindow: 5,
      encryption: "Server-side isolate",
    },
  });
}
