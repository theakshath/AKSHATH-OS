import { NextRequest, NextResponse } from "next/server";
import path from "path";
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  ALLOWED_ATTACHMENT_MIME_TYPES,
  MAX_ATTACHMENT_SIZE,
  acquireInquiryLock,
  checkConnectionRateLimit,
  getInquirySignature,
  releaseInquiryLock,
  sanitizeInput,
  saveConnectionInquiry,
  saveSecureAttachment,
} from "@/lib/connectionStorage";
import { CONNECTION_MODES } from "@/data/connection";
import { sendConnectionInquiryEmail } from "@/lib/emailService";
import { ConnectionAttachmentMeta, ConnectionModeId } from "@/types/connection";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_MODE_IDS = new Set<ConnectionModeId>(CONNECTION_MODES.map((m) => m.id));

interface ParsedPayload {
  mode: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  projectTitle: string;
  projectDescription: string;
  projectCategory: string;
  requiredTechnologies: string;
  budgetRange: string;
  expectedTimeline: string;
  hackathonName: string;
  requiredRole: string;
  technologies: string;
  teamDescription: string;
  eventDate: string;
  serviceRequired: string;
  organization: string;
  partnershipType: string;
  proposalDescription: string;
  honeypot: string;
  attachmentFile: File | null;
}

function strField(val: unknown): string {
  return typeof val === "string" ? sanitizeInput(val) : "";
}

async function parseRequest(req: NextRequest): Promise<ParsedPayload> {
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const fd = await req.formData();
    const rawFile = fd.get("attachment");
    const attachmentFile =
      rawFile instanceof File && rawFile.size > 0 ? rawFile : null;

    return {
      mode: strField(fd.get("mode")),
      fullName: strField(fd.get("fullName")),
      email: strField(fd.get("email")),
      subject: strField(fd.get("subject")),
      message: strField(fd.get("message")),
      projectTitle: strField(fd.get("projectTitle")),
      projectDescription: strField(fd.get("projectDescription")),
      projectCategory: strField(fd.get("projectCategory")),
      requiredTechnologies: strField(fd.get("requiredTechnologies")),
      budgetRange: strField(fd.get("budgetRange")),
      expectedTimeline: strField(fd.get("expectedTimeline")),
      hackathonName: strField(fd.get("hackathonName")),
      requiredRole: strField(fd.get("requiredRole")),
      technologies: strField(fd.get("technologies")),
      teamDescription: strField(fd.get("teamDescription")),
      eventDate: strField(fd.get("eventDate")),
      serviceRequired: strField(fd.get("serviceRequired")),
      organization: strField(fd.get("organization")),
      partnershipType: strField(fd.get("partnershipType")),
      proposalDescription: strField(fd.get("proposalDescription")),
      honeypot: strField(fd.get("honeypot")),
      attachmentFile,
    };
  }

  const body = (await req.json()) as Record<string, unknown>;
  return {
    mode: strField(body.mode),
    fullName: strField(body.fullName),
    email: strField(body.email),
    subject: strField(body.subject),
    message: strField(body.message),
    projectTitle: strField(body.projectTitle),
    projectDescription: strField(body.projectDescription),
    projectCategory: strField(body.projectCategory),
    requiredTechnologies: strField(body.requiredTechnologies),
    budgetRange: strField(body.budgetRange),
    expectedTimeline: strField(body.expectedTimeline),
    hackathonName: strField(body.hackathonName),
    requiredRole: strField(body.requiredRole),
    technologies: strField(body.technologies),
    teamDescription: strField(body.teamDescription),
    eventDate: strField(body.eventDate),
    serviceRequired: strField(body.serviceRequired),
    organization: strField(body.organization),
    partnershipType: strField(body.partnershipType),
    proposalDescription: strField(body.proposalDescription),
    honeypot: strField(body.honeypot),
    attachmentFile: null,
  };
}

export async function POST(req: NextRequest) {
  let lockSignature: string | null = null;
  let persisted = false;

  try {
    const data = await parseRequest(req);

    // 1. Silent honeypot spam trap
    if (data.honeypot !== "") {
      return NextResponse.json(
        { success: true, message: "Inquiry processed." },
        { status: 200 }
      );
    }

    // 2. Validate mode & common fields
    const errors: Record<string, string> = {};
    const mode = data.mode as ConnectionModeId;
    const modeMeta = CONNECTION_MODES.find((m) => m.id === mode);

    if (!VALID_MODE_IDS.has(mode) || !modeMeta) {
      errors.mode = "Please select a valid communication mode.";
    }

    if (!data.fullName || data.fullName.length < 2 || data.fullName.length > 100) {
      errors.fullName = "Full name must be between 2 and 100 characters.";
    }

    if (!data.email || !EMAIL_REGEX.test(data.email) || data.email.length > 120) {
      errors.email = "Please provide a valid email address.";
    }

    // 3. Mode-specific validations & structured normalization
    let primaryTitle = "";
    let summaryBody = "";
    const details: Record<string, string> = {};

    if (mode === "direct-contact") {
      if (!data.subject || data.subject.length < 3 || data.subject.length > 150) {
        errors.subject = "Subject must be between 3 and 150 characters.";
      }
      if (!data.message || data.message.length < 15 || data.message.length > 3000) {
        errors.message = "Message must be between 15 and 3,000 characters.";
      }
      primaryTitle = data.subject;
      summaryBody = data.message;
      details.Subject = data.subject;
    } else if (mode === "start-project") {
      if (!data.projectTitle || data.projectTitle.length < 3 || data.projectTitle.length > 150) {
        errors.projectTitle = "Project title must be between 3 and 150 characters.";
      }
      if (!data.projectDescription || data.projectDescription.length < 15 || data.projectDescription.length > 3000) {
        errors.projectDescription = "Project description must be between 15 and 3,000 characters.";
      }
      if (!data.projectCategory || data.projectCategory.length < 2 || data.projectCategory.length > 100) {
        errors.projectCategory = "Please select or specify a project category.";
      }
      if (!data.requiredTechnologies || data.requiredTechnologies.length < 2 || data.requiredTechnologies.length > 300) {
        errors.requiredTechnologies = "Please list required technologies.";
      }
      if (!data.expectedTimeline || data.expectedTimeline.length < 2 || data.expectedTimeline.length > 100) {
        errors.expectedTimeline = "Please specify an expected timeline.";
      }
      primaryTitle = data.projectTitle;
      summaryBody = data.projectDescription;
      details["Project Category"] = data.projectCategory;
      details["Required Technologies"] = data.requiredTechnologies;
      details["Expected Timeline"] = data.expectedTimeline;
      if (data.budgetRange) details["Budget Range"] = data.budgetRange.slice(0, 100);
    } else if (mode === "find-teammate") {
      if (!data.hackathonName || data.hackathonName.length < 2 || data.hackathonName.length > 150) {
        errors.hackathonName = "Hackathon or competition name is required.";
      }
      if (!data.requiredRole || data.requiredRole.length < 2 || data.requiredRole.length > 100) {
        errors.requiredRole = "Please specify the required role.";
      }
      if (!data.technologies || data.technologies.length < 2 || data.technologies.length > 300) {
        errors.technologies = "Please specify target technologies.";
      }
      if (!data.teamDescription || data.teamDescription.length < 15 || data.teamDescription.length > 3000) {
        errors.teamDescription = "Team description must be between 15 and 3,000 characters.";
      }
      primaryTitle = `${data.hackathonName} — ${data.requiredRole}`;
      summaryBody = data.teamDescription;
      details["Hackathon / Competition"] = data.hackathonName;
      details["Required Role"] = data.requiredRole;
      details["Technologies"] = data.technologies;
      if (data.eventDate) details["Event Date"] = data.eventDate.slice(0, 100);
    } else if (mode === "freelance-services") {
      if (!data.serviceRequired || data.serviceRequired.length < 2 || data.serviceRequired.length > 150) {
        errors.serviceRequired = "Please specify the service required.";
      }
      if (!data.projectDescription || data.projectDescription.length < 15 || data.projectDescription.length > 3000) {
        errors.projectDescription = "Project description must be between 15 and 3,000 characters.";
      }
      if (!data.expectedTimeline || data.expectedTimeline.length < 2 || data.expectedTimeline.length > 100) {
        errors.expectedTimeline = "Please specify a timeline.";
      }
      primaryTitle = data.serviceRequired;
      summaryBody = data.projectDescription;
      details["Service Required"] = data.serviceRequired;
      details["Timeline"] = data.expectedTimeline;
      if (data.budgetRange) details["Budget"] = data.budgetRange.slice(0, 100);
    } else if (mode === "partnerships") {
      if (!data.partnershipType || data.partnershipType.length < 2 || data.partnershipType.length > 150) {
        errors.partnershipType = "Please select or specify a partnership type.";
      }
      if (!data.proposalDescription || data.proposalDescription.length < 15 || data.proposalDescription.length > 3000) {
        errors.proposalDescription = "Proposal description must be between 15 and 3,000 characters.";
      }
      primaryTitle = data.organization
        ? `${data.partnershipType} (${data.organization})`
        : data.partnershipType;
      summaryBody = data.proposalDescription;
      details["Partnership Type"] = data.partnershipType;
      if (data.organization) details["Organization"] = data.organization.slice(0, 150);
    }

    // 4. Optional file attachment validation
    let attachmentMeta: ConnectionAttachmentMeta | undefined;
    if (data.attachmentFile) {
      const file = data.attachmentFile;
      const ext = path.extname(file.name).toLowerCase();
      if (file.size > MAX_ATTACHMENT_SIZE) {
        errors.attachment = "Attachment must be 2 MB or smaller.";
      } else if (
        !ALLOWED_ATTACHMENT_EXTENSIONS.has(ext) ||
        (file.type && !ALLOWED_ATTACHMENT_MIME_TYPES.has(file.type))
      ) {
        errors.attachment =
          "Unsupported file format. Allowed: PDF, PNG, JPG, TXT, MD.";
      }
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

    // 5. Duplicate submission check
    const signature = getInquirySignature(mode, data.email, primaryTitle, summaryBody);
    const lockAcquired = await acquireInquiryLock(signature, {
      mode,
      email: data.email,
      primaryTitle,
      summaryBody,
    });
    if (!lockAcquired) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Duplicate inquiry detected. This submission was already recorded recently.",
        },
        { status: 409 }
      );
    }
    lockSignature = signature;

    // 6. Rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimit = checkConnectionRateLimit(ip);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Rate limit exceeded. Please wait 15 minutes before submitting another inquiry.",
        },
        { status: 429 }
      );
    }

    // 7. Save validated attachment (if present) outside public/
    if (data.attachmentFile) {
      const arrayBuffer = await data.attachmentFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      attachmentMeta = saveSecureAttachment(
        buffer,
        data.attachmentFile.name,
        data.attachmentFile.type || "application/octet-stream"
      );
    }

    // 8. Persist inquiry to Connection Center storage (decoupled from email delivery)
    const saved = await saveConnectionInquiry({
      mode,
      modeTitle: modeMeta!.title,
      fullName: data.fullName,
      email: data.email,
      primaryTitle,
      summaryBody,
      details,
      attachment: attachmentMeta,
    });

    persisted = true;

    // 9. Attempt optional Zoho Mail SMTP notification (never fails a saved inquiry)
    let emailResult: {
      sent: boolean;
      provider?: string;
      providerId?: string;
      reason?: string;
    } = { sent: false };
    try {
      emailResult = await sendConnectionInquiryEmail(saved);
    } catch (emailErr) {
      console.error("Connection Center email dispatch failed after DB save:", emailErr);
      emailResult = { sent: false, reason: "EMAIL_DISPATCH_EXCEPTION" };
    }

    return NextResponse.json(
      {
        success: true,
        inquiryId: saved.id,
        createdAt: saved.createdAt,
        mode: saved.mode,
        modeTitle: saved.modeTitle,
        databasePersisted: true,
        emailDispatched: emailResult.sent,
        emailReason: emailResult.reason,
        message: emailResult.sent
          ? "Your inquiry has been securely saved and forwarded to Akshath CH."
          : "Your inquiry has been securely saved to the AKSHATH.OS Connection Center.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Connection Center API error:", err);
    return NextResponse.json(
      {
        success: false,
        databasePersisted: false,
        error:
          "Unable to save your inquiry due to a server storage error. Please try again.",
      },
      { status: 500 }
    );
  } finally {
    if (lockSignature) {
      releaseInquiryLock(lockSignature, persisted);
    }
  }
}

export async function GET() {
  return NextResponse.json({
    status: "active",
    channel: "AKSHATH.OS // CONNECTION_CENTER",
    modes: CONNECTION_MODES.map((m) => ({ id: m.id, code: m.code, title: m.title })),
    telemetry: {
      rateLimitWindow: "15 minutes",
      maxSubmissionsPerWindow: 5,
      maxAttachmentBytes: MAX_ATTACHMENT_SIZE,
    },
  });
}
