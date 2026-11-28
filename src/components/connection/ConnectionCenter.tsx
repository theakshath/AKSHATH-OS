"use client";

import React, { useState, useRef } from "react";
import {
  Mail,
  Rocket,
  Users,
  Briefcase,
  Handshake,
  Lock,
  Terminal,
  Send,
  CheckCircle2,
  AlertTriangle,
  Paperclip,
  X,
  Eye,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import {
  CONNECTION_CONFIG,
  CONNECTION_MODES,
  PARTNERSHIP_TYPES,
  PROJECT_CATEGORIES,
} from "@/data/connection";
import {
  ConnectionFormErrors,
  ConnectionFormValues,
  ConnectionModeId,
} from "@/types/connection";
import { ConnectionChannelsPanel } from "@/components/connection/ConnectionChannelsPanel";
import { ConnectionAdminModal } from "@/components/connection/ConnectionAdminModal";

const MODE_ICONS: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-4 h-4" />,
  Rocket: <Rocket className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Handshake: <Handshake className="w-4 h-4" />,
};

const INITIAL_VALUES: ConnectionFormValues = {
  mode: "direct-contact",
  fullName: "",
  email: "",
  subject: "",
  message: "",
  projectTitle: "",
  projectDescription: "",
  projectCategory: PROJECT_CATEGORIES[0],
  requiredTechnologies: "",
  budgetRange: "",
  expectedTimeline: "",
  hackathonName: "",
  requiredRole: "",
  technologies: "",
  teamDescription: "",
  eventDate: "",
  serviceRequired: "",
  organization: "",
  partnershipType: PARTNERSHIP_TYPES[0],
  proposalDescription: "",
  honeypot: "",
};

export function ConnectionCenter() {
  const [formData, setFormData] = useState<ConnectionFormValues>(INITIAL_VALUES);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<ConnectionFormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progressStage, setProgressStage] = useState<
    "idle" | "validating" | "saving" | "done"
  >("idle");
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    inquiryId: string;
    createdAt: string;
    modeTitle: string;
    message: string;
  } | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const submitLockRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeMode =
    CONNECTION_MODES.find((m) => m.id === formData.mode) || CONNECTION_MODES[0];

  const handleModeSwitch = (modeId: ConnectionModeId) => {
    setFormData((prev) => ({ ...prev, mode: modeId }));
    setErrors({});
    setApiError(null);
    setIsConfirming(false);
    setSubmissionSuccess(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      setErrors((prev) => ({ ...prev, attachment: undefined }));
      return;
    }

    const ext = `.${file.name.split(".").pop()?.toLowerCase() || ""}`;
    if (file.size > CONNECTION_CONFIG.maxAttachmentBytes) {
      setErrors((prev) => ({
        ...prev,
        attachment: "Attachment must be 2 MB or smaller.",
      }));
      setAttachment(null);
      return;
    }
    if (!CONNECTION_CONFIG.allowedAttachmentExtensions.includes(ext)) {
      setErrors((prev) => ({
        ...prev,
        attachment: "Allowed formats: PDF, PNG, JPG, TXT, MD.",
      }));
      setAttachment(null);
      return;
    }

    setErrors((prev) => ({ ...prev, attachment: undefined }));
    setAttachment(file);
  };

  const validateForm = (): boolean => {
    const newErrors: ConnectionFormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters.";
    }
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.mode === "direct-contact") {
      if (!formData.subject.trim() || formData.subject.trim().length < 3) {
        newErrors.subject = "Subject must be at least 3 characters.";
      }
      if (!formData.message.trim() || formData.message.trim().length < 15) {
        newErrors.message = "Message must be at least 15 characters.";
      }
    } else if (formData.mode === "start-project") {
      if (!formData.projectTitle.trim() || formData.projectTitle.trim().length < 3) {
        newErrors.projectTitle = "Project title must be at least 3 characters.";
      }
      if (
        !formData.projectDescription.trim() ||
        formData.projectDescription.trim().length < 15
      ) {
        newErrors.projectDescription =
          "Project description must be at least 15 characters.";
      }
      if (!formData.projectCategory.trim()) {
        newErrors.projectCategory = "Please select a project category.";
      }
      if (!formData.requiredTechnologies.trim()) {
        newErrors.requiredTechnologies = "Please list required technologies.";
      }
      if (!formData.expectedTimeline.trim()) {
        newErrors.expectedTimeline = "Please specify an expected timeline.";
      }
    } else if (formData.mode === "find-teammate") {
      if (!formData.hackathonName.trim() || formData.hackathonName.trim().length < 2) {
        newErrors.hackathonName = "Hackathon or competition name is required.";
      }
      if (!formData.requiredRole.trim()) {
        newErrors.requiredRole = "Please specify the required role.";
      }
      if (!formData.technologies.trim()) {
        newErrors.technologies = "Please specify target technologies.";
      }
      if (!formData.teamDescription.trim() || formData.teamDescription.trim().length < 15) {
        newErrors.teamDescription = "Team description must be at least 15 characters.";
      }
    } else if (formData.mode === "freelance-services") {
      if (!formData.serviceRequired.trim()) {
        newErrors.serviceRequired = "Please specify the service required.";
      }
      if (
        !formData.projectDescription.trim() ||
        formData.projectDescription.trim().length < 15
      ) {
        newErrors.projectDescription =
          "Project description must be at least 15 characters.";
      }
      if (!formData.expectedTimeline.trim()) {
        newErrors.expectedTimeline = "Please specify a timeline.";
      }
    } else if (formData.mode === "partnerships") {
      if (!formData.partnershipType.trim()) {
        newErrors.partnershipType = "Please select a partnership type.";
      }
      if (
        !formData.proposalDescription.trim() ||
        formData.proposalDescription.trim().length < 15
      ) {
        newErrors.proposalDescription =
          "Proposal description must be at least 15 characters.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReviewClick = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    if (!validateForm()) return;
    setIsConfirming(true);
  };

  const handleConfirmSubmit = async () => {
    if (isSubmitting || submitLockRef.current) return;
    setApiError(null);
    submitLockRef.current = true;
    setIsSubmitting(true);
    setProgressStage("validating");

    try {
      const payload = new FormData();
      (Object.keys(formData) as Array<keyof ConnectionFormValues>).forEach((key) => {
        const val = formData[key];
        if (typeof val === "string") {
          payload.append(key, val);
        }
      });
      if (attachment) {
        payload.append("attachment", attachment);
      }

      setProgressStage("saving");

      const res = await fetch("/api/connection", {
        method: "POST",
        body: payload,
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.databasePersisted) {
        setApiError(
          data.error || "Unable to save your inquiry. Please verify your fields and retry."
        );
        if (data.errors) {
          setErrors(data.errors);
        }
        setIsConfirming(false);
        setIsSubmitting(false);
        setProgressStage("idle");
        submitLockRef.current = false;
        return;
      }

      setProgressStage("done");
      setSubmissionSuccess({
        inquiryId: data.inquiryId,
        createdAt: data.createdAt || new Date().toISOString(),
        modeTitle: data.modeTitle || activeMode.title,
        message: data.message,
      });
      setIsConfirming(false);
      setIsSubmitting(false);
      submitLockRef.current = false;
    } catch {
      setApiError("Network error while reaching the Connection Center backend.");
      setIsConfirming(false);
      setIsSubmitting(false);
      setProgressStage("idle");
      submitLockRef.current = false;
    }
  };

  const handleReset = () => {
    setSubmissionSuccess(null);
    setApiError(null);
    setIsConfirming(false);
    setProgressStage("idle");
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFormData((prev) => ({
      ...INITIAL_VALUES,
      mode: prev.mode,
    }));
    setErrors({});
  };

  // Compute live brief preview fields
  const getPreviewBrief = () => {
    if (formData.mode === "direct-contact") {
      return {
        headline: formData.subject || "Direct Inquiry Subject",
        body: formData.message || "Your message will appear here in real time...",
        tags: [] as { label: string; value: string }[],
      };
    }
    if (formData.mode === "start-project") {
      return {
        headline: formData.projectTitle || "Untitled Project Brief",
        body:
          formData.projectDescription ||
          "Your project description and scope will render here...",
        tags: [
          { label: "Category", value: formData.projectCategory },
          { label: "Tech Stack", value: formData.requiredTechnologies || "TBD" },
          { label: "Timeline", value: formData.expectedTimeline || "TBD" },
          ...(formData.budgetRange
            ? [{ label: "Budget", value: formData.budgetRange }]
            : []),
        ],
      };
    }
    if (formData.mode === "find-teammate") {
      return {
        headline:
          formData.hackathonName || formData.requiredRole
            ? `${formData.hackathonName || "Event"} — ${formData.requiredRole || "Role"}`
            : "Hackathon Squad Brief",
        body:
          formData.teamDescription ||
          "Your squad details and goals will appear here...",
        tags: [
          { label: "Role", value: formData.requiredRole || "TBD" },
          { label: "Tech", value: formData.technologies || "TBD" },
          ...(formData.eventDate
            ? [{ label: "Event Date", value: formData.eventDate }]
            : []),
        ],
      };
    }
    if (formData.mode === "freelance-services") {
      return {
        headline: formData.serviceRequired || "Service Request Brief",
        body:
          formData.projectDescription ||
          "Your service requirements will render here...",
        tags: [
          { label: "Timeline", value: formData.expectedTimeline || "TBD" },
          ...(formData.budgetRange
            ? [{ label: "Budget", value: formData.budgetRange }]
            : []),
        ],
      };
    }
    return {
      headline: formData.organization
        ? `${formData.partnershipType} (${formData.organization})`
        : formData.partnershipType || "Partnership Proposal",
      body:
        formData.proposalDescription ||
        "Your partnership proposal details will appear here...",
      tags: [
        { label: "Type", value: formData.partnershipType },
        ...(formData.organization
          ? [{ label: "Org", value: formData.organization }]
          : []),
      ],
    };
  };

  const preview = getPreviewBrief();

  const buildMailtoBackup = () => {
    const sub = `[AKSHATH.OS ${activeMode.title}] ${preview.headline}`;
    const body = `Hi Akshath,\n\nMode: ${activeMode.title}\nFrom: ${formData.fullName} (${formData.email})\n\n${preview.body}`;
    return `mailto:${CONNECTION_CONFIG.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="relative rounded-3xl bg-[#05080D]/90 border border-accent-cyan/35 shadow-[0_0_60px_rgba(66,217,245,0.1)] backdrop-blur-2xl overflow-hidden">
      {/* Top Ambient Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

      {/* Top Command HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#102338]/75 border-b border-accent-cyan/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display font-bold text-white text-sm sm:text-base tracking-wide">
                AKSHATH.OS {"//"} CONNECTION CENTER
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/35">
                5 MODES ACTIVE
              </span>
            </div>
            <p className="font-mono text-[11px] text-[#C5D0DA]">
              {CONNECTION_CONFIG.channelSignal} • Response Target: {CONNECTION_CONFIG.responseTime}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAdminOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#05080D] border border-white/15 hover:border-accent-cyan/45 text-xs font-mono text-[#C5D0DA] hover:text-white transition-colors"
        >
          <Lock className="w-3.5 h-3.5 text-accent-cyan" />
          <span>Admin Inbox</span>
        </button>
      </div>

      {/* Mode Selector Bar (A - E) */}
      <div className="p-4 sm:px-6 bg-[#102338]/35 border-b border-white/10">
        <div
          role="tablist"
          aria-label="Communication Modes"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
        >
          {CONNECTION_MODES.map((m) => {
            const isSelected = formData.mode === m.id;
            const isRed = m.accent === "red";
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleModeSwitch(m.id)}
                className={`p-3 rounded-xl border text-left transition-all motion-reduce:transition-none flex flex-col justify-between gap-2 ${
                  isSelected
                    ? isRed
                      ? "bg-[#FF303B]/15 border-[#FF303B]/70 shadow-[0_0_20px_rgba(255,48,59,0.15)]"
                      : "bg-accent-cyan/15 border-accent-cyan/70 shadow-[0_0_20px_rgba(66,217,245,0.15)]"
                    : "bg-[#05080D]/60 border-white/10 hover:border-accent-cyan/40"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? isRed
                          ? "bg-[#FF303B] text-white"
                          : "bg-accent-cyan text-[#05080D]"
                        : "bg-[#102338] text-accent-cyan"
                    }`}
                  >
                    {MODE_ICONS[m.iconName]}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#C5D0DA]">
                    MODE {m.code}
                  </span>
                </div>
                <div>
                  <div className="font-display font-bold text-xs sm:text-sm text-white">
                    {m.title}
                  </div>
                  <div className="font-mono text-[10px] text-[#C5D0DA] truncate">
                    {m.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Responsive Multi-Panel Workspace */}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Channels & Mode Briefing (Desktop 4 cols, Tablet 5 cols) */}
        <div className="md:col-span-5 xl:col-span-4 space-y-5">
          <div className="p-4 rounded-xl bg-[#102338]/50 border border-accent-cyan/25 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan font-bold">
                MODE {activeMode.code} {"//"} BRIEFING
              </span>
              <span className="font-mono text-[10px] text-[#C5D0DA]">
                {activeMode.badge}
              </span>
            </div>
            <h3 className="font-display font-bold text-white text-base">
              {activeMode.title}
            </h3>
            <p className="font-mono text-xs text-[#C5D0DA] leading-relaxed">
              {activeMode.description}
            </p>
          </div>

          <ConnectionChannelsPanel />
        </div>

        {/* Center Column: Dynamic Form / Confirmation / Receipt (Desktop 5 cols, Tablet 7 cols) */}
        <div className="md:col-span-7 xl:col-span-5 rounded-2xl bg-[#102338]/45 border border-accent-cyan/30 p-5 sm:p-6">
          {submissionSuccess ? (
            <div className="py-5 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <h4 className="font-display text-xl font-bold text-white">
                  Inquiry Saved to Connection Center
                </h4>
                <p className="font-mono text-xs text-[#C5D0DA] max-w-md mx-auto">
                  {submissionSuccess.message}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#05080D]/80 border border-emerald-500/30 text-left font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#C5D0DA]">INQUIRY ID:</span>
                  <span className="text-emerald-400 font-bold">
                    {submissionSuccess.inquiryId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Mode:</span>
                  <span className="text-accent-cyan">{submissionSuccess.modeTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Storage:</span>
                  <span className="text-white">Persisted (Verified)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Timestamp:</span>
                  <span className="text-[#C5D0DA]">
                    {new Date(submissionSuccess.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildMailtoBackup()}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#05080D] hover:bg-accent-cyan/15 border border-accent-cyan/45 text-accent-cyan font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-accent-cyan text-[#05080D] font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-colors"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          ) : isConfirming ? (
            /* Pre-Submission Confirmation Step */
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <ShieldCheck className="w-4 h-4 text-accent-cyan" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Confirm Inquiry Before Submitting
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#05080D]/80 border border-accent-cyan/30 font-mono text-xs space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Mode:</span>
                  <span className="text-accent-cyan font-bold">{activeMode.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Name:</span>
                  <span className="text-white">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Email:</span>
                  <span className="text-white">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#C5D0DA]">Title / Subject:</span>
                  <span className="text-white truncate max-w-[200px]">
                    {preview.headline}
                  </span>
                </div>
                {attachment && (
                  <div className="flex justify-between">
                    <span className="text-[#C5D0DA]">Attachment:</span>
                    <span className="text-accent-cyan">{attachment.name}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-white/10 text-[#C5D0DA] whitespace-pre-wrap max-h-36 overflow-y-auto">
                  {preview.body}
                </div>
              </div>

              {isSubmitting && (
                <div className="p-3 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 font-mono text-xs text-accent-cyan flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" />
                  <span>
                    {progressStage === "validating"
                      ? "Validating fields & attachment..."
                      : "Saving inquiry to Connection Center..."}
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setIsConfirming(false)}
                  className="flex-1 py-2.5 rounded-lg bg-[#05080D] border border-white/15 hover:border-white/40 text-white font-mono text-xs transition-colors disabled:opacity-50"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleConfirmSubmit}
                  className="flex-1 py-2.5 rounded-lg bg-accent-cyan text-[#05080D] font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Submitting..." : "Confirm & Submit"}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Dynamic Mode Form */
            <form onSubmit={handleReviewClick} className="space-y-4" noValidate>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  {activeMode.code}. {activeMode.title} Form
                </span>
                <span className="font-mono text-[10px] text-[#C5D0DA]">
                  * Required
                </span>
              </div>

              {apiError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FF303B]/15 border border-[#FF303B]/45 flex items-start gap-2 text-xs font-mono text-[#FF303B]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{apiError}</span>
                </div>
              )}

              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="hp_check_field"
                  autoComplete="off"
                  data-lpignore="true"
                  tabIndex={-1}
                  value={formData.honeypot}
                  onChange={(e) =>
                    setFormData({ ...formData, honeypot: e.target.value })
                  }
                />
              </div>

              {/* Common Fields: Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label
                    htmlFor="conn-fullName"
                    className="block text-xs font-mono font-semibold text-white"
                  >
                    Full Name <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    id="conn-fullName"
                    type="text"
                    required
                    placeholder="e.g. Jordan Lee"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                      errors.fullName
                        ? "border-[#FF303B]"
                        : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none`}
                  />
                  {errors.fullName && (
                    <span className="text-[10px] font-mono text-[#FF303B] block">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="conn-email"
                    className="block text-xs font-mono font-semibold text-white"
                  >
                    Email Address <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    id="conn-email"
                    type="email"
                    required
                    placeholder="jordan@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                      errors.email
                        ? "border-[#FF303B]"
                        : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none`}
                  />
                  {errors.email && (
                    <span className="text-[10px] font-mono text-[#FF303B] block">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* MODE A: Direct Contact */}
              {formData.mode === "direct-contact" && (
                <>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-subject"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Subject <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.subject.length}/150
                      </span>
                    </div>
                    <input
                      id="conn-subject"
                      type="text"
                      required
                      maxLength={150}
                      placeholder="e.g. Full-Stack Developer Role / Quick Question"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.subject
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none`}
                    />
                    {errors.subject && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-message"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Message <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.message.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="conn-message"
                      rows={4}
                      required
                      maxLength={3000}
                      placeholder="Write your message here (minimum 15 characters)..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.message
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none resize-none`}
                    />
                    {errors.message && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.message}
                      </span>
                    )}
                  </div>
                </>
              )}

              {/* MODE B: Start a Project */}
              {formData.mode === "start-project" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-projectTitle"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Project Title <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-projectTitle"
                        type="text"
                        required
                        placeholder="e.g. AI Telemetry Dashboard"
                        value={formData.projectTitle}
                        onChange={(e) =>
                          setFormData({ ...formData, projectTitle: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.projectTitle
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.projectTitle && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.projectTitle}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-projectCategory"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Project Category <span className="text-accent-cyan">*</span>
                      </label>
                      <select
                        id="conn-projectCategory"
                        value={formData.projectCategory}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectCategory: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      >
                        {PROJECT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-projectDescription"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Project Description <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.projectDescription.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="conn-projectDescription"
                      rows={3}
                      required
                      maxLength={3000}
                      placeholder="Describe goals, core features, and target users..."
                      value={formData.projectDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectDescription: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.projectDescription
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none resize-none`}
                    />
                    {errors.projectDescription && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.projectDescription}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="conn-requiredTechnologies"
                      className="block text-xs font-mono font-semibold text-white"
                    >
                      Required Technologies <span className="text-accent-cyan">*</span>
                    </label>
                    <input
                      id="conn-requiredTechnologies"
                      type="text"
                      required
                      placeholder="e.g. Next.js 15, Three.js, TypeScript, Python"
                      value={formData.requiredTechnologies}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requiredTechnologies: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.requiredTechnologies
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none`}
                    />
                    {errors.requiredTechnologies && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.requiredTechnologies}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-expectedTimeline"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Expected Timeline <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-expectedTimeline"
                        type="text"
                        required
                        placeholder="e.g. 4 – 6 Weeks"
                        value={formData.expectedTimeline}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            expectedTimeline: e.target.value,
                          })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.expectedTimeline
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.expectedTimeline && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.expectedTimeline}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-budgetRange"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Budget Range <span className="text-[#C5D0DA]">(Optional)</span>
                      </label>
                      <input
                        id="conn-budgetRange"
                        type="text"
                        placeholder="e.g. $1,000 – $3,000"
                        value={formData.budgetRange}
                        onChange={(e) =>
                          setFormData({ ...formData, budgetRange: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* MODE C: Find a Teammate */}
              {formData.mode === "find-teammate" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-hackathonName"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Hackathon / Competition <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-hackathonName"
                        type="text"
                        required
                        placeholder="e.g. Smart India Hackathon"
                        value={formData.hackathonName}
                        onChange={(e) =>
                          setFormData({ ...formData, hackathonName: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.hackathonName
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.hackathonName && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.hackathonName}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-requiredRole"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Required Role <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-requiredRole"
                        type="text"
                        required
                        placeholder="e.g. Frontend / 3D Web Lead"
                        value={formData.requiredRole}
                        onChange={(e) =>
                          setFormData({ ...formData, requiredRole: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.requiredRole
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.requiredRole && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.requiredRole}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-technologies"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Technologies <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-technologies"
                        type="text"
                        required
                        placeholder="e.g. Next.js, FastAPI, LangGraph"
                        value={formData.technologies}
                        onChange={(e) =>
                          setFormData({ ...formData, technologies: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.technologies
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.technologies && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.technologies}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-eventDate"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Event Date <span className="text-[#C5D0DA]">(Optional)</span>
                      </label>
                      <input
                        id="conn-eventDate"
                        type="text"
                        placeholder="e.g. Dec 12–14, 2026"
                        value={formData.eventDate}
                        onChange={(e) =>
                          setFormData({ ...formData, eventDate: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-teamDescription"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Team Description <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.teamDescription.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="conn-teamDescription"
                      rows={3}
                      required
                      maxLength={3000}
                      placeholder="Describe current team members, problem track, and goals..."
                      value={formData.teamDescription}
                      onChange={(e) =>
                        setFormData({ ...formData, teamDescription: e.target.value })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.teamDescription
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none resize-none`}
                    />
                    {errors.teamDescription && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.teamDescription}
                      </span>
                    )}
                  </div>
                </>
              )}

              {/* MODE D: Freelance & Services */}
              {formData.mode === "freelance-services" && (
                <>
                  <div className="space-y-1">
                    <label
                      htmlFor="conn-serviceRequired"
                      className="block text-xs font-mono font-semibold text-white"
                    >
                      Service Required <span className="text-accent-cyan">*</span>
                    </label>
                    <input
                      id="conn-serviceRequired"
                      type="text"
                      required
                      placeholder="e.g. Custom 3D Landing Page / Next.js Dashboard UI"
                      value={formData.serviceRequired}
                      onChange={(e) =>
                        setFormData({ ...formData, serviceRequired: e.target.value })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.serviceRequired
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none`}
                    />
                    {errors.serviceRequired && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.serviceRequired}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-freelanceDescription"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Project Description <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.projectDescription.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="conn-freelanceDescription"
                      rows={3}
                      required
                      maxLength={3000}
                      placeholder="Outline deliverables, design references, and expectations..."
                      value={formData.projectDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectDescription: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.projectDescription
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none resize-none`}
                    />
                    {errors.projectDescription && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.projectDescription}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-freelanceBudget"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Budget <span className="text-[#C5D0DA]">(Optional)</span>
                      </label>
                      <input
                        id="conn-freelanceBudget"
                        type="text"
                        placeholder="e.g. $500 – $1,500"
                        value={formData.budgetRange}
                        onChange={(e) =>
                          setFormData({ ...formData, budgetRange: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-freelanceTimeline"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Timeline <span className="text-accent-cyan">*</span>
                      </label>
                      <input
                        id="conn-freelanceTimeline"
                        type="text"
                        required
                        placeholder="e.g. 2 – 3 Weeks"
                        value={formData.expectedTimeline}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            expectedTimeline: e.target.value,
                          })
                        }
                        className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                          errors.expectedTimeline
                            ? "border-[#FF303B]"
                            : "border-white/15 focus:border-accent-cyan"
                        } text-white font-mono text-xs focus:outline-none`}
                      />
                      {errors.expectedTimeline && (
                        <span className="text-[10px] font-mono text-[#FF303B] block">
                          {errors.expectedTimeline}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* MODE E: Partnerships */}
              {formData.mode === "partnerships" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label
                        htmlFor="conn-organization"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Organization <span className="text-[#C5D0DA]">(Optional)</span>
                      </label>
                      <input
                        id="conn-organization"
                        type="text"
                        placeholder="e.g. Tech Club / Startup Name"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({ ...formData, organization: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="conn-partnershipType"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Partnership Type <span className="text-accent-cyan">*</span>
                      </label>
                      <select
                        id="conn-partnershipType"
                        value={formData.partnershipType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            partnershipType: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                      >
                        {PARTNERSHIP_TYPES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label
                        htmlFor="conn-proposalDescription"
                        className="block text-xs font-mono font-semibold text-white"
                      >
                        Proposal Description <span className="text-accent-cyan">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-[#C5D0DA]">
                        {formData.proposalDescription.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="conn-proposalDescription"
                      rows={4}
                      required
                      maxLength={3000}
                      placeholder="Describe the partnership vision, mutual goals, and next steps..."
                      value={formData.proposalDescription}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          proposalDescription: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 rounded-lg bg-[#05080D] border ${
                        errors.proposalDescription
                          ? "border-[#FF303B]"
                          : "border-white/15 focus:border-accent-cyan"
                      } text-white font-mono text-xs focus:outline-none resize-none`}
                    />
                    {errors.proposalDescription && (
                      <span className="text-[10px] font-mono text-[#FF303B] block">
                        {errors.proposalDescription}
                      </span>
                    )}
                  </div>
                </>
              )}

              {/* Optional Secure File Attachment */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-white font-semibold">
                    Attachment <span className="text-[#C5D0DA]">(Optional • Max 2MB)</span>
                  </span>
                  <span className="text-[#C5D0DA]">PDF, PNG, JPG, TXT, MD</span>
                </div>

                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#05080D] border border-dashed border-white/20 hover:border-accent-cyan/50 cursor-pointer text-xs font-mono text-[#C5D0DA] transition-colors truncate">
                    <Paperclip className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
                    <span className="truncate">
                      {attachment ? attachment.name : "Attach brief, spec, or screenshot..."}
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.txt,.md"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {attachment && (
                    <button
                      type="button"
                      onClick={() => {
                        setAttachment(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      aria-label="Remove attachment"
                      className="p-2 rounded-lg bg-[#05080D] border border-white/15 hover:border-[#FF303B]/50 text-[#C5D0DA] hover:text-[#FF303B]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {errors.attachment && (
                  <span className="text-[10px] font-mono text-[#FF303B] block">
                    {errors.attachment}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-accent-cyan text-[#05080D] font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(66,217,245,0.2)]"
              >
                <Eye className="w-4 h-4" />
                <span>Review &amp; Confirm Inquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Live Message / Project Brief Preview (Desktop 3 cols, full width below on tablet/mobile) */}
        <div className="md:col-span-12 xl:col-span-3 rounded-2xl bg-[#05080D]/80 border border-white/15 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-accent-cyan" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                Live Brief Preview
              </span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#102338] text-accent-cyan border border-accent-cyan/30">
              MODE {activeMode.code}
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <span className="text-[10px] text-[#C5D0DA] uppercase block">
                From
              </span>
              <span className="text-white font-semibold block truncate">
                {formData.fullName || "Your Name"}{" "}
                <span className="text-accent-cyan">
                  ({formData.email || "you@example.com"})
                </span>
              </span>
            </div>

            <div>
              <span className="text-[10px] text-[#C5D0DA] uppercase block">
                Title / Subject
              </span>
              <span className="text-white font-bold block break-words">
                {preview.headline}
              </span>
            </div>

            {preview.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {preview.tags.map((t) => (
                  <span
                    key={t.label}
                    className="px-2 py-0.5 rounded bg-[#102338] border border-white/10 text-[10px] text-[#C5D0DA]"
                  >
                    <strong className="text-accent-cyan">{t.label}:</strong> {t.value}
                  </span>
                ))}
              </div>
            )}

            <div className="p-3 rounded-xl bg-[#102338]/40 border-l-2 border-accent-cyan text-[11px] text-[#C5D0DA] whitespace-pre-wrap break-words min-h-[90px] max-h-56 overflow-y-auto leading-relaxed">
              {preview.body}
            </div>

            {attachment && (
              <div className="flex items-center gap-1.5 text-[11px] text-accent-cyan truncate">
                <Paperclip className="w-3 h-3 shrink-0" />
                <span className="truncate">{attachment.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Console Footer */}
      <div className="px-4 sm:px-6 py-3 bg-[#102338]/75 border-t border-accent-cyan/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[#C5D0DA]">
        <span>AKSHATH CH {"//"} DAVANGERE, KARNATAKA, INDIA</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 break-all">
          <span>EMAIL: {CONNECTION_CONFIG.email}</span>
          <span className="hidden sm:inline">•</span>
          <span>GITHUB: github.com/akshath</span>
        </div>
      </div>

      {/* Private Admin Inbox Modal */}
      <ConnectionAdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}
