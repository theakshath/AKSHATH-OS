import nodemailer from "nodemailer";
import { Resend } from "resend";
import { CollaborationSubmission } from "@/types/collaboration";
import { ContactMessage } from "@/types/contact";

const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL ||
  process.env.NOTIFICATION_RECIPIENT_EMAIL ||
  "akshathch861@gmail.com";

const RESEND_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "AKSHATH.OS Portfolio <onboarding@resend.dev>";

export interface EmailDispatchResult {
  sent: boolean;
  provider?: "resend" | "smtp" | "none";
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
 * Configure Nodemailer transport with available SMTP credentials (optional fallback).
 */
function getTransporter() {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

/**
 * Send email via Resend API when RESEND_API_KEY is configured
 */
async function sendViaResend(params: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<EmailDispatchResult | null> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: [RECIPIENT_EMAIL],
      replyTo: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });

    if (error || !data?.id) {
      const errorMsg = error?.message || "Email provider did not confirm acceptance.";
      console.error("[EMAIL_DISPATCH] Resend rejected message:", errorMsg);
      return {
        sent: false,
        provider: "resend",
        reason: errorMsg,
      };
    }

    return {
      sent: true,
      provider: "resend",
      providerId: data.id,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Resend request failed.";
    console.error("[EMAIL_DISPATCH] Resend exception:", err);
    return {
      sent: false,
      provider: "resend",
      reason: errorMsg,
    };
  }
}

/**
 * Send an email notification for a new Collaboration Proposal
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

  const resendResult = await sendViaResend({
    replyTo: submission.email,
    subject,
    text: textContent,
    html: htmlContent,
  });
  if (resendResult) {
    return resendResult;
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.info(
      `[EMAIL_DISPATCH] No RESEND_API_KEY or SMTP credentials set. Proposal ${submission.id} recorded in database.`
    );
    return { sent: false, provider: "none", reason: "EMAIL_PROVIDER_NOT_CONFIGURED" };
  }

  const senderUser = process.env.EMAIL_USER || process.env.SMTP_USER || RECIPIENT_EMAIL;
  try {
    const info = await transporter.sendMail({
      from: `"AKSHATH.OS Relay" <${senderUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: submission.email,
      subject,
      text: textContent,
      html: htmlContent,
    });
    return { sent: true, provider: "smtp", providerId: info.messageId };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "TRANSPORTER_ERROR";
    console.error("[EMAIL_DISPATCH] Failed to send via transporter:", err);
    return { sent: false, provider: "smtp", reason: errorMsg };
  }
}

/**
 * Send an email notification for a new Contact Console Message.
 * Prioritizes Resend (RESEND_API_KEY), with optional Nodemailer SMTP fallback.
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

  // 1. Primary: Resend API
  const resendResult = await sendViaResend({
    replyTo: message.email,
    subject,
    text: textContent,
    html: htmlContent,
  });
  if (resendResult) {
    return resendResult;
  }

  // 2. Fallback: Configured SMTP / Gmail App Password
  const transporter = getTransporter();
  if (!transporter) {
    console.warn(
      `[EMAIL_DISPATCH] Email provider not configured (missing RESEND_API_KEY or SMTP credentials). Contact message ${message.id} was NOT delivered.`
    );
    return {
      sent: false,
      provider: "none",
      reason: "EMAIL_PROVIDER_NOT_CONFIGURED",
    };
  }

  const senderUser = process.env.EMAIL_USER || process.env.SMTP_USER || RECIPIENT_EMAIL;

  try {
    const info = await transporter.sendMail({
      from: `"AKSHATH.OS Relay" <${senderUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: message.email,
      subject,
      text: textContent,
      html: htmlContent,
    });
    return { sent: true, provider: "smtp", providerId: info.messageId };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "TRANSPORTER_ERROR";
    console.error("[EMAIL_DISPATCH] Failed to send contact email via transporter:", err);
    return { sent: false, provider: "smtp", reason: errorMsg };
  }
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
