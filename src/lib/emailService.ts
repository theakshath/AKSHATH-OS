import nodemailer from "nodemailer";
import { CollaborationSubmission } from "@/types/collaboration";
import { ConnectionInquiryRecord } from "@/types/connection";
import { ContactMessage } from "@/types/contact";

const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL ||
  process.env.NOTIFICATION_RECIPIENT_EMAIL ||
  "akshathchdev876@zohomail.in";

export interface EmailDispatchResult {
  sent: boolean;
  provider?: "smtp" | "none";
  providerId?: string;
  reason?: string;
}

/**
 * Escape HTML special characters in user-supplied fields before embedding in HTML emails
 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Configure Nodemailer transport exclusively for Zoho Mail SMTP (smtp.zoho.in).
 * Supports port 465 (SSL) and port 587 (STARTTLS).
 */
function getTransporter() {
  const user = process.env.ZOHO_SMTP_USER?.trim();
  const pass = process.env.ZOHO_SMTP_PASS?.trim();

  if (!user || !pass) {
    return null;
  }

  const host = process.env.ZOHO_SMTP_HOST?.trim() || "smtp.zoho.in";
  const parsedPort = Number(process.env.ZOHO_SMTP_PORT);
  const port = parsedPort === 587 || parsedPort === 465 ? parsedPort : 465;
  const secure = port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: port === 587,
    auth: { user, pass },
  });
}

/**
 * Shared Zoho Mail SMTP dispatch helper. Never throws; returns structured status.
 */
async function sendViaSmtp(params: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  recordId: string;
  label: string;
}): Promise<EmailDispatchResult> {
  const transporter = getTransporter();
  const senderUser = process.env.ZOHO_SMTP_USER?.trim();
  if (!transporter || !senderUser) {
    console.warn(
      `[EMAIL_DISPATCH] Zoho SMTP credentials not configured. ${params.label} ${params.recordId} saved in database without email notification.`
    );
    return {
      sent: false,
      provider: "none",
      reason: "EMAIL_PROVIDER_NOT_CONFIGURED",
    };
  }

  try {
    const info = await transporter.sendMail({
      from: `"AKSHATH.OS Relay" <${senderUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return { sent: true, provider: "smtp", providerId: info.messageId };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "TRANSPORTER_ERROR";
    console.error(`[EMAIL_DISPATCH] Failed to send ${params.label} via Zoho SMTP:`, err);
    return { sent: false, provider: "smtp", reason: errorMsg };
  }
}

/**
 * Send an email notification for a new Collaboration Proposal via Zoho Mail SMTP
 */
export async function sendCollaborationEmail(
  submission: CollaborationSubmission
): Promise<EmailDispatchResult> {
  const subject = `[AKSHATH.OS] New Proposal: ${submission.category} — "${submission.projectTitle}"`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 650px; margin: 0 auto; background: #05080D; color: #FFFFFF; border: 1px solid rgba(66, 217, 245, 0.4); border-radius: 16px; padding: 28px;">
      <div style="border-bottom: 1px solid rgba(66, 217, 245, 0.25); padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 11px; letter-spacing: 2px; color: #42D9F5; font-family: monospace; text-transform: uppercase;">AKSHATH.OS // COLLABORATION DISPATCH</span>
        <h2 style="margin: 6px 0 0 0; color: #FFFFFF; font-size: 22px;">New Collaboration Proposal Received</h2>
      </div>

      <div style="margin-bottom: 20px; background: rgba(10, 16, 26, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 18px;">
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #42D9F5;">Category:</strong> ${escapeHtml(submission.category)}
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Project / Role Title:</strong> <span style="color: #42D9F5; font-weight: bold;">${escapeHtml(submission.projectTitle)}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">From:</strong> ${escapeHtml(submission.fullName)} (<a href="mailto:${escapeHtml(submission.email)}" style="color: #42D9F5; text-decoration: underline;">${escapeHtml(submission.email)}</a>)
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Expected Timeline:</strong> ${escapeHtml(submission.expectedTimeline)}
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Required Skills:</strong> ${escapeHtml(submission.requiredSkills)}
        </p>
        ${
          submission.portfolioUrl
            ? `<p style="margin: 0; font-size: 13px; color: #94A3B8;">
                <strong style="color: #FFFFFF;">Portfolio / GitHub:</strong> <a href="${escapeHtml(submission.portfolioUrl)}" style="color: #42D9F5;" target="_blank">${escapeHtml(submission.portfolioUrl)}</a>
               </p>`
            : ""
        }
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #42D9F5; letter-spacing: 1px; text-transform: uppercase;">Description & Scope</h4>
        <div style="background: rgba(10, 16, 26, 0.6); border-left: 3px solid #42D9F5; padding: 14px 18px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(submission.description)}</div>
      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; font-size: 11px; color: #64748B; font-family: monospace;">
        <span>ID: ${escapeHtml(submission.id)} • ${escapeHtml(submission.createdAt)} • Akshath CH Portfolio Relay</span>
      </div>
    </div>
  `;

  const textContent = `
AKSHATH.OS // NEW COLLABORATION PROPOSAL
---------------------------------------------
Category: ${submission.category}
Project/Role: ${submission.projectTitle}
From: ${submission.fullName} (${submission.email})
Timeline: ${submission.expectedTimeline}
Skills: ${submission.requiredSkills}
${submission.portfolioUrl ? `Link: ${submission.portfolioUrl}\n` : ""}
Description:
${submission.description}

ID: ${submission.id}
Timestamp: ${submission.createdAt}
  `.trim();

  return sendViaSmtp({
    replyTo: submission.email,
    subject,
    text: textContent,
    html: htmlContent,
    recordId: submission.id,
    label: "Collaboration proposal",
  });
}

/**
 * Send an email notification for a new Contact Console Message via Zoho Mail SMTP
 */
export async function sendContactMessageEmail(
  message: Pick<ContactMessage, "id" | "createdAt" | "name" | "email" | "subject" | "message">
): Promise<EmailDispatchResult> {
  const subject = `[Portfolio Contact] ${message.subject}`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 650px; margin: 0 auto; background: #05080D; color: #FFFFFF; border: 1px solid rgba(66, 217, 245, 0.4); border-radius: 16px; padding: 28px;">
      <div style="border-bottom: 1px solid rgba(66, 217, 245, 0.25); padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 11px; letter-spacing: 2px; color: #42D9F5; font-family: monospace; text-transform: uppercase;">AKSHATH.OS // CONTACT CONSOLE MESSAGE</span>
        <h2 style="margin: 6px 0 0 0; color: #FFFFFF; font-size: 22px;">New Contact Form Message</h2>
      </div>

      <div style="margin-bottom: 20px; background: rgba(10, 16, 26, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 18px;">
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Visitor Name:</strong> ${escapeHtml(message.name)}
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Visitor Email (Reply-To):</strong> <a href="mailto:${escapeHtml(message.email)}" style="color: #42D9F5; text-decoration: underline;">${escapeHtml(message.email)}</a>
        </p>
        <p style="margin: 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Subject:</strong> <span style="color: #42D9F5; font-weight: bold;">${escapeHtml(message.subject)}</span>
        </p>
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #42D9F5; letter-spacing: 1px; text-transform: uppercase;">Message</h4>
        <div style="background: rgba(10, 16, 26, 0.6); border-left: 3px solid #42D9F5; padding: 14px 18px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(message.message)}</div>
      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; font-size: 11px; color: #64748B; font-family: monospace;">
        <span>ID: ${escapeHtml(message.id)} • ${escapeHtml(message.createdAt)} • Transmitted via AKSHATH.OS Terminal</span>
      </div>
    </div>
  `;

  const textContent = `
AKSHATH.OS // NEW CONTACT FORM MESSAGE
---------------------------------------------
Visitor Name: ${message.name}
Visitor Email (Reply-To): ${message.email}
Subject: ${message.subject}

Message:
${message.message}

ID: ${message.id}
Timestamp: ${message.createdAt}
  `.trim();

  return sendViaSmtp({
    replyTo: message.email,
    subject,
    text: textContent,
    html: htmlContent,
    recordId: message.id,
    label: "Contact message",
  });
}

/**
 * Send an email notification for a new Connection Center Inquiry via Zoho Mail SMTP
 */
export async function sendConnectionInquiryEmail(
  inquiry: ConnectionInquiryRecord
): Promise<EmailDispatchResult> {
  const subject = `[AKSHATH.OS] ${inquiry.modeTitle}: ${inquiry.primaryTitle}`;

  const detailEntries = Object.entries(inquiry.details || {}).filter(
    ([, val]) => typeof val === "string" && val.trim() !== ""
  );

  const detailsHtml = detailEntries
    .map(
      ([key, val]) =>
        `<p style="margin: 0 0 8px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">${escapeHtml(key)}:</strong> ${escapeHtml(val)}
        </p>`
    )
    .join("");

  const detailsText = detailEntries
    .map(([key, val]) => `${key}: ${val}`)
    .join("\n");

  const attachmentLine = inquiry.attachment
    ? `${inquiry.attachment.originalName} (${Math.round(inquiry.attachment.size / 1024)} KB)`
    : "";

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 650px; margin: 0 auto; background: #05080D; color: #FFFFFF; border: 1px solid rgba(66, 217, 245, 0.4); border-radius: 16px; padding: 28px;">
      <div style="border-bottom: 1px solid rgba(66, 217, 245, 0.25); padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 11px; letter-spacing: 2px; color: #42D9F5; font-family: monospace; text-transform: uppercase;">AKSHATH.OS // CONNECTION CENTER</span>
        <h2 style="margin: 6px 0 0 0; color: #FFFFFF; font-size: 22px;">New ${escapeHtml(inquiry.modeTitle)} Inquiry</h2>
      </div>

      <div style="margin-bottom: 20px; background: rgba(10, 16, 26, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 18px;">
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #42D9F5;">Mode:</strong> ${escapeHtml(inquiry.modeTitle)} (${escapeHtml(inquiry.mode)})
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Title / Subject:</strong> <span style="color: #42D9F5; font-weight: bold;">${escapeHtml(inquiry.primaryTitle)}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">From:</strong> ${escapeHtml(inquiry.fullName)} (<a href="mailto:${escapeHtml(inquiry.email)}" style="color: #42D9F5; text-decoration: underline;">${escapeHtml(inquiry.email)}</a>)
        </p>
        ${detailsHtml}
        ${
          attachmentLine
            ? `<p style="margin: 8px 0 0 0; font-size: 13px; color: #94A3B8;">
                <strong style="color: #FFFFFF;">Attachment:</strong> ${escapeHtml(attachmentLine)}
               </p>`
            : ""
        }
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #42D9F5; letter-spacing: 1px; text-transform: uppercase;">Summary / Details</h4>
        <div style="background: rgba(10, 16, 26, 0.6); border-left: 3px solid #42D9F5; padding: 14px 18px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">${escapeHtml(inquiry.summaryBody)}</div>
      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; font-size: 11px; color: #64748B; font-family: monospace;">
        <span>ID: ${escapeHtml(inquiry.id)} • ${escapeHtml(inquiry.createdAt)} • Akshath CH Connection Center</span>
      </div>
    </div>
  `;

  const textContent = `
AKSHATH.OS // CONNECTION CENTER INQUIRY
---------------------------------------------
Mode: ${inquiry.modeTitle} (${inquiry.mode})
Title / Subject: ${inquiry.primaryTitle}
From: ${inquiry.fullName} (${inquiry.email})
${detailsText ? `${detailsText}\n` : ""}${attachmentLine ? `Attachment: ${attachmentLine}\n` : ""}
Summary:
${inquiry.summaryBody}

ID: ${inquiry.id}
Timestamp: ${inquiry.createdAt}
  `.trim();

  return sendViaSmtp({
    replyTo: inquiry.email,
    subject,
    text: textContent,
    html: htmlContent,
    recordId: inquiry.id,
    label: "Connection inquiry",
  });
}

/**
 * Generate a mailto URI for instant, zero-setup 1-click emailing from user's client
 */
export function buildCollaborationMailto(submission: {
  fullName: string;
  email: string;
  category: string;
  projectTitle: string;
  description: string;
  requiredSkills: string;
  expectedTimeline: string;
  portfolioUrl?: string;
}): string {
  const subject = `[AKSHATH.OS] Collaboration: ${submission.category} — ${submission.projectTitle}`;
  const body = `Hi Akshath,\n\nI have submitted a collaboration proposal through your portfolio:\n\n• Category: ${submission.category}\n• Project / Role: ${submission.projectTitle}\n• From: ${submission.fullName} (${submission.email})\n• Timeline: ${submission.expectedTimeline}\n• Skills: ${submission.requiredSkills}\n${submission.portfolioUrl ? `• Link: ${submission.portfolioUrl}\n` : ""}\nDescription:\n${submission.description}\n\nLooking forward to hearing from you!\n\nBest regards,\n${submission.fullName}`;

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Generate a mailto URI for instant contact dispatch
 */
export function buildContactMailto(message: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const subject = `[AKSHATH.OS Contact] ${message.subject}`;
  const body = `Hi Akshath,\n\n${message.message}\n\n---\nFrom: ${message.name} (${message.email})`;

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
