"use client";

import React, { useState, useRef } from "react";
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Terminal,
  Mail,
} from "lucide-react";
import { ContactFormValues, ContactFormErrors } from "@/types/contact";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    id: string;
    createdAt: string;
    message: string;
    mailtoUrl?: string;
    emailDispatched?: boolean;
    emailReason?: string;
  } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const submitLockRef = useRef(false);

  // Client-side validation
  const validateForm = (): boolean => {
    const newErrors: ContactFormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name (minimum 2 characters).";
    }

    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please provide a valid email address.";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be between 3 and 150 characters.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      newErrors.message = "Message must be at least 15 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || submitLockRef.current) return;

    setApiError(null);

    if (!validateForm()) return;

    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.emailDispatched) {
        setApiError(
          data.error || "Failed to deliver message to Akshath's inbox. Please try again."
        );
        if (data.errors) {
          setErrors(data.errors);
        }
        setIsSubmitting(false);
        submitLockRef.current = false;
        return;
      }

      // Email provider acceptance confirmed by backend
      setSubmissionSuccess({
        id: data.messageId,
        createdAt: data.createdAt || new Date().toISOString(),
        message: data.message,
        mailtoUrl: data.mailtoUrl,
        emailDispatched: data.emailDispatched,
        emailReason: data.emailReason,
      });
      setIsSubmitting(false);
      submitLockRef.current = false;
    } catch (err) {
      console.error("Contact dispatch error:", err);
      setApiError("Network timeout. Could not reach AKSHATH.OS communication relay.");
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const handleReset = () => {
    setSubmissionSuccess(null);
    setApiError(null);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    });
    setErrors({});
  };

  return (
    <div className="p-6 sm:p-7 rounded-2xl bg-background-navy/60 border border-accent-cyan/30 backdrop-blur-xl relative overflow-hidden shadow-[0_0_30px_rgba(66,217,245,0.06)]">
      {/* SUCCESS CONFIRMATION RECEIPT */}
      {submissionSuccess ? (
        <div className="py-6 text-center space-y-5 animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.25)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-xl font-bold text-white">
              Transmission Confirmed &amp; Delivered!
            </h4>
            <p className="font-mono text-xs text-typography-secondary max-w-md mx-auto leading-relaxed">
              {submissionSuccess.message}
            </p>
          </div>

          {/* Receipt Specs */}
          <div className="max-w-md mx-auto p-4 rounded-xl bg-background-midnight/80 border border-emerald-500/30 text-left font-mono text-xs space-y-2">
            <div className="flex justify-between border-b border-white/10 pb-2 text-typography-muted">
              <span>STATUS:</span>
              <span className="text-emerald-400 font-bold">STORED IN INBOX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-typography-muted">Message ID:</span>
              <span className="text-white font-semibold">{submissionSuccess.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-typography-muted">Sender:</span>
              <span className="text-accent-cyan">{formData.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-typography-muted">Subject:</span>
              <span className="text-white">{formData.subject}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-typography-muted">Target Inbox:</span>
              <a
                href="mailto:akshathchdev876@zohomail.in"
                className="text-accent-cyan font-bold hover:underline"
              >
                akshathchdev876@zohomail.in
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-typography-muted">Timestamp:</span>
              <span className="text-typography-secondary">
                {new Date(submissionSuccess.createdAt).toLocaleString()}
              </span>
            </div>

            {submissionSuccess.emailDispatched ? (
              <div className="mt-2 p-2 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Delivered directly to Akshath&apos;s Zoho Mail inbox.</span>
              </div>
            ) : (
              <div className="mt-2 p-2 rounded bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan text-[11px] space-y-1">
                <div className="flex items-center gap-1 font-bold">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Email Backup:</span>
                </div>
                <p className="text-[10px] text-typography-secondary">
                  Click below to open your email client pre-addressed to <strong>akshathchdev876@zohomail.in</strong>.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {submissionSuccess.mailtoUrl && (
              <a
                href={submissionSuccess.mailtoUrl}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-400 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Send Copy from My Email App</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-all shadow-[0_0_15px_rgba(66,217,245,0.25)]"
            >
              Transmit Another Message
            </button>
          </div>
        </div>
      ) : (
        /* INTERACTIVE TRANSMISSION FORM */
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                COMMUNICATION DISPATCH
              </span>
            </div>
            <span className="text-[10px] font-mono text-typography-muted">
              Direct to Akshath CH
            </span>
          </div>

          {/* API Error Alert */}
          {apiError && (
            <div className="p-3 rounded-lg bg-accent-red/15 border border-accent-red/40 flex items-center gap-2 text-xs text-accent-red">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          {/* Hidden Spam Honeypot Field */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="website_url_hp"
              tabIndex={-1}
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
            />
          </div>

          {/* Row 1: Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="block text-xs font-mono font-semibold text-white">
                Your Name <span className="text-accent-cyan">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Jordan Lee"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-lg bg-background-midnight border ${
                  errors.name ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
              />
              {errors.name && (
                <span className="text-[10px] font-mono text-accent-red block">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono font-semibold text-white">
                Your Email <span className="text-accent-cyan">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="jordan@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-lg bg-background-midnight border ${
                  errors.email ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
              />
              {errors.email && (
                <span className="text-[10px] font-mono text-accent-red block">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          {/* Subject Field */}
          <div className="space-y-1">
            <label className="block text-xs font-mono font-semibold text-white">
              Transmission Subject <span className="text-accent-cyan">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Opportunity Inquiry // Creative Frontend Role"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-lg bg-background-midnight border ${
                errors.subject ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
              } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
            />
            {errors.subject && (
              <span className="text-[10px] font-mono text-accent-red block">
                {errors.subject}
              </span>
            )}
          </div>

          {/* Message Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-mono font-semibold text-white">
                Message Content <span className="text-accent-cyan">*</span>
              </label>
              <span className="text-[10px] font-mono text-typography-muted">
                {formData.message.length} / 3000 chars
              </span>
            </div>
            <textarea
              required
              rows={4}
              placeholder="Type your message, questions, or project timeline here..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-lg bg-background-midnight border ${
                errors.message ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
              } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all resize-none`}
            />
            {errors.message && (
              <span className="text-[10px] font-mono text-accent-red block">
                {errors.message}
              </span>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[11px] font-mono text-typography-muted flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Response SLA: &lt; 24 Hours</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 disabled:opacity-50 shadow-[0_0_20px_rgba(66,217,245,0.3)] transition-all"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
