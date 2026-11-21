import nodemailer from "nodemailer";
import { CollaborationSubmission } from "@/types/collaboration";
import { ContactMessage } from "@/types/contact";

const RECIPIENT_EMAIL = process.env.NOTIFICATION_RECIPIENT_EMAIL || "akshathch567@gmail.com";

/**
 * Configure Nodemailer transport with available credentials.
 * Supports:
 * 1. GMAIL_APP_PASSWORD or EMAIL_PASS with EMAIL_USER
 * 2. Standard SMTP (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)
 */
function getTransporter() {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  // If host is explicitly specified, use custom SMTP
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass },
    });
  }

  // Default to Google Gmail SMTP service
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

/**
 * Send an email notification for a new Collaboration Proposal
 */
export async function sendCollaborationEmail(
  submission: CollaborationSubmission
): Promise<{ sent: boolean; reason?: string }> {
  const transporter = getTransporter();

  if (!transporter) {
    console.info(
      `[EMAIL_DISPATCH] SMTP credentials not set in environment (EMAIL_USER / EMAIL_PASS). Proposal ${submission.id} recorded safely in database. Mailto fallback ready.`
    );
    return { sent: false, reason: "NO_SMTP_CREDENTIALS" };
  }

  const senderUser = process.env.EMAIL_USER || process.env.SMTP_USER || RECIPIENT_EMAIL;

  const subject = `🚀 [AKSHATH.OS] New Proposal: ${submission.category} — "${submission.projectTitle}"`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 650px; margin: 0 auto; background: #05080D; color: #FFFFFF; border: 1px solid rgba(66, 217, 245, 0.4); border-radius: 16px; padding: 28px; box-shadow: 0 0 30px rgba(66,217,245,0.15);">
      <div style="border-bottom: 1px solid rgba(66, 217, 245, 0.25); padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 11px; letter-spacing: 2px; color: #42D9F5; font-family: monospace; text-transform: uppercase;">AKSHATH.OS // COLLABORATION DISPATCH</span>
        <h2 style="margin: 6px 0 0 0; color: #FFFFFF; font-size: 22px;">New Collaboration Proposal Received</h2>
      </div>

      <div style="margin-bottom: 20px; background: rgba(10, 16, 26, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 18px;">
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #42D9F5;">Category:</strong> ${submission.category}
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Project / Role Title:</strong> <span style="color: #42D9F5; font-weight: bold;">${submission.projectTitle}</span>
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">From:</strong> ${submission.fullName} (<a href="mailto:${submission.email}" style="color: #42D9F5; text-decoration: underline;">${submission.email}</a>)
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Expected Timeline:</strong> ${submission.expectedTimeline}
        </p>
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Required Skills:</strong> ${submission.requiredSkills}
        </p>
        ${
          submission.portfolioUrl
            ? `<p style="margin: 0; font-size: 13px; color: #94A3B8;">
                <strong style="color: #FFFFFF;">Portfolio / GitHub:</strong> <a href="${submission.portfolioUrl}" style="color: #42D9F5;" target="_blank">${submission.portfolioUrl}</a>
               </p>`
            : ""
        }
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #42D9F5; letter-spacing: 1px; text-transform: uppercase;">Description & Scope</h4>
        <div style="background: rgba(10, 16, 26, 0.6); border-left: 3px solid #42D9F5; padding: 14px 18px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">
          ${submission.description}
        </div>
      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; font-size: 11px; color: #64748B; font-family: monospace; display: flex; justify-content: space-between;">
        <span>ID: ${submission.id}</span>
        <span>•</span>
        <span>${submission.createdAt}</span>
        <span>•</span>
        <span>Akshath CH Portfolio Relay</span>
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
  `;

  try {
    await transporter.sendMail({
      from: `"AKSHATH.OS Relay" <${senderUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: submission.email,
      subject,
      text: textContent,
      html: htmlContent,
    });
    return { sent: true };
  } catch (err: any) {
    console.error("[EMAIL_DISPATCH] Failed to send via transporter:", err);
    return { sent: false, reason: err?.message || "TRANSPORTER_ERROR" };
  }
}

/**
 * Send an email notification for a new Contact Console Message
 */
export async function sendContactMessageEmail(
  message: ContactMessage
): Promise<{ sent: boolean; reason?: string }> {
  const transporter = getTransporter();

  if (!transporter) {
    console.info(
      `[EMAIL_DISPATCH] SMTP credentials not set in environment. Contact message ${message.id} recorded safely in database. Mailto fallback ready.`
    );
    return { sent: false, reason: "NO_SMTP_CREDENTIALS" };
  }

  const senderUser = process.env.EMAIL_USER || process.env.SMTP_USER || RECIPIENT_EMAIL;

  const subject = `📩 [AKSHATH.OS] Message from ${message.name}: "${message.subject}"`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 650px; margin: 0 auto; background: #05080D; color: #FFFFFF; border: 1px solid rgba(66, 217, 245, 0.4); border-radius: 16px; padding: 28px; box-shadow: 0 0 30px rgba(66,217,245,0.15);">
      <div style="border-bottom: 1px solid rgba(66, 217, 245, 0.25); padding-bottom: 16px; margin-bottom: 24px;">
        <span style="font-size: 11px; letter-spacing: 2px; color: #42D9F5; font-family: monospace; text-transform: uppercase;">AKSHATH.OS // CONTACT CONSOLE MESSAGE</span>
        <h2 style="margin: 6px 0 0 0; color: #FFFFFF; font-size: 22px;">Incoming Direct Transmission</h2>
      </div>

      <div style="margin-bottom: 20px; background: rgba(10, 16, 26, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 18px;">
        <p style="margin: 0 0 10px 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">From:</strong> ${message.name} (<a href="mailto:${message.email}" style="color: #42D9F5; text-decoration: underline;">${message.email}</a>)
        </p>
        <p style="margin: 0; font-size: 13px; color: #94A3B8;">
          <strong style="color: #FFFFFF;">Subject:</strong> <span style="color: #42D9F5; font-weight: bold;">${message.subject}</span>
        </p>
      </div>

      <div style="margin-bottom: 24px;">
        <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #42D9F5; letter-spacing: 1px; text-transform: uppercase;">Message</h4>
        <div style="background: rgba(10, 16, 26, 0.6); border-left: 3px solid #42D9F5; padding: 14px 18px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #E2E8F0; white-space: pre-wrap;">
          ${message.message}
        </div>
      </div>

      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; font-size: 11px; color: #64748B; font-family: monospace;">
        <span>ID: ${message.id} • ${message.createdAt} • Transmitted via AKSHATH.OS Terminal</span>
      </div>
    </div>
  `;

  const textContent = `
AKSHATH.OS // INCOMING CONTACT TRANSMISSION
---------------------------------------------
From: ${message.name} (${message.email})
Subject: ${message.subject}

Message:
${message.message}

ID: ${message.id}
Timestamp: ${message.createdAt}
  `;

  try {
    await transporter.sendMail({
      from: `"AKSHATH.OS Relay" <${senderUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: message.email,
      subject,
      text: textContent,
      html: htmlContent,
    });
    return { sent: true };
  } catch (err: any) {
    console.error("[EMAIL_DISPATCH] Failed to send contact email via transporter:", err);
    return { sent: false, reason: err?.message || "TRANSPORTER_ERROR" };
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
