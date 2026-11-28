"use client";

import React, { useState } from "react";
import {
  Rocket,
  Users,
  Trophy,
  GitPullRequest,
  Briefcase,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  Sparkles,
  Link as LinkIcon,
  Shield,
  Lock,
  ArrowRight,
  Layers,
  Cpu,
  Mail,
} from "lucide-react";
import { COLLABORATION_CATEGORIES } from "@/data/collaboration";
import {
  CollaborationCategory,
  CollaborationFormValues,
  CollaborationFormErrors,
} from "@/types/collaboration";
import { AdminConsoleModal } from "@/components/collaboration/AdminConsoleModal";

const ICON_MAP: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Trophy: <Trophy className="w-4 h-4" />,
  GitPullRequest: <GitPullRequest className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  GraduationCap: <GraduationCap className="w-4 h-4" />,
};

export function UnifiedCollaborationFrame() {
  const [selectedCategory, setSelectedCategory] = useState<CollaborationCategory>(
    COLLABORATION_CATEGORIES[0]
  );
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState<CollaborationFormValues>({
    fullName: "",
    email: "",
    category: COLLABORATION_CATEGORIES[0].title,
    projectTitle: "",
    description: "",
    requiredSkills: "",
    expectedTimeline: COLLABORATION_CATEGORIES[0].suggestedTimeline,
    portfolioUrl: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<CollaborationFormErrors>({});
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

  // Switch category within the frame
  const handleCategoryChange = (category: CollaborationCategory) => {
    setSelectedCategory(category);
    setFormData((prev) => ({
      ...prev,
      category: category.title,
      expectedTimeline: prev.expectedTimeline || category.suggestedTimeline,
    }));
    // Clear any previous error on category
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: undefined }));
    }
  };

  // Add popular skill to form
  const handleAddSkill = (skill: string) => {
    if (!formData.requiredSkills.includes(skill)) {
      const updated = formData.requiredSkills.trim()
        ? `${formData.requiredSkills.trim()}, ${skill}`
        : skill;
      setFormData((prev) => ({ ...prev, requiredSkills: updated }));
    }
  };

  // Client-side validation
  const validateForm = (): boolean => {
    const newErrors: CollaborationFormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlRegex = /^https?:\/\/.+/i;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (minimum 2 characters).";
    }

    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.projectTitle.trim() || formData.projectTitle.trim().length < 3) {
      newErrors.projectTitle = "Project or idea title is required (minimum 3 characters).";
    }

    if (!formData.description.trim() || formData.description.trim().length < 15) {
      newErrors.description = "Please describe your proposal in at least 15 characters.";
    }

    if (!formData.requiredSkills.trim()) {
      newErrors.requiredSkills = "Please list key skills or technical domains.";
    }

    if (!formData.expectedTimeline.trim()) {
      newErrors.expectedTimeline = "Please specify an anticipated timeline or sprint duration.";
    }

    if (formData.portfolioUrl && formData.portfolioUrl.trim()) {
      if (!urlRegex.test(formData.portfolioUrl.trim())) {
        newErrors.portfolioUrl = "URL must start with http:// or https://";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/collaboration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setApiError(
          data.error || "Failed to transmit collaboration proposal. Please try again."
        );
        if (data.errors) {
          setErrors(data.errors);
        }
        setIsSubmitting(false);
        return;
      }

      // Confirmed success from backend only
      setSubmissionSuccess({
        id: data.submissionId,
        createdAt: data.createdAt || new Date().toISOString(),
        message: data.message,
        mailtoUrl: data.mailtoUrl,
        emailDispatched: data.emailDispatched,
        emailReason: data.emailReason,
      });
      setIsSubmitting(false);
    } catch (err) {
      console.error("Submission failed:", err);
      setApiError("Network connection error. Could not reach AKSHATH.OS collaboration service.");
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionSuccess(null);
    setApiError(null);
    setFormData({
      fullName: "",
      email: "",
      category: selectedCategory.title,
      projectTitle: "",
      description: "",
      requiredSkills: "",
      expectedTimeline: selectedCategory.suggestedTimeline,
      portfolioUrl: "",
      honeypot: "",
    });
    setErrors({});
  };

  const isRed = selectedCategory.accent === "red";

  return (
    <div className="relative rounded-3xl bg-background-midnight/90 border border-accent-cyan/35 shadow-[0_0_60px_rgba(66,217,245,0.12)] backdrop-blur-2xl overflow-hidden">
      {/* Top Ambient Glow Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

      {/* Frame Top Header HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-background-navy/80 border-b border-accent-cyan/25 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_15px_rgba(66,217,245,0.25)]">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white text-base sm:text-lg tracking-wide">
                COLLABORATION COMMAND CONSOLE
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                ACTIVE
              </span>
            </div>
            <p className="font-mono text-[11px] text-typography-muted">
              Select any collaboration track below to reconfigure the mission terminal in real-time
            </p>
          </div>
        </div>

        {/* Lockbox / Owner Review Portal */}
        <button
          onClick={() => setIsAdminOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-midnight border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/40 font-mono text-xs transition-all"
          title="Owner Submissions Review Console"
        >
          <Lock className="w-3.5 h-3.5 text-accent-cyan" />
          <span>Owner Portal</span>
        </button>
      </div>

      {/* INTERACTIVE OPTION SELECTOR (All Tracks in Single Frame) */}
      <div className="p-4 sm:p-6 bg-background-navy/40 border-b border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs font-semibold text-accent-cyan uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Choose What You Want to Collaborate On ({COLLABORATION_CATEGORIES.length} Tracks):</span>
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-typography-muted">
            Track: <strong className="text-white">{selectedCategory.title}</strong>
          </span>
        </div>

        {/* Category Pills / Cards within the same frame */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
          {COLLABORATION_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory.id === cat.id;
            const catIsRed = cat.accent === "red";

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat)}
                className={`relative flex flex-col items-start justify-between p-3 rounded-xl border text-left transition-all duration-200 group ${
                  isSelected
                    ? catIsRed
                      ? "bg-accent-red/20 border-accent-red/70 shadow-[0_0_20px_rgba(255,48,59,0.25)] ring-1 ring-accent-red"
                      : "bg-accent-cyan/20 border-accent-cyan/70 shadow-[0_0_20px_rgba(66,217,245,0.25)] ring-1 ring-accent-cyan"
                    : "bg-background-midnight/80 border-white/10 hover:border-accent-cyan/40 hover:bg-background-navy/60"
                }`}
              >
                {/* Active Indicator Beacon */}
                {isSelected && (
                  <span
                    className={`absolute top-2 right-2 w-2 h-2 rounded-full ${
                      catIsRed ? "bg-accent-red shadow-[0_0_8px_#FF303B]" : "bg-accent-cyan shadow-[0_0_8px_#42D9F5]"
                    } animate-pulse`}
                  />
                )}

                <div className="space-y-1.5 w-full">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                        isSelected
                          ? catIsRed
                            ? "bg-accent-red text-background-midnight font-bold"
                            : "bg-accent-cyan text-background-midnight font-bold"
                          : "bg-white/10 text-typography-secondary group-hover:text-white"
                      }`}
                    >
                      {ICON_MAP[cat.iconName]}
                    </div>
                    <span className="font-mono text-[10px] text-typography-muted">
                      {cat.number}
                    </span>
                  </div>

                  <h4
                    className={`font-display text-xs font-bold leading-snug line-clamp-1 ${
                      isSelected ? "text-white font-extrabold" : "text-typography-secondary group-hover:text-white"
                    }`}
                  >
                    {cat.title}
                  </h4>
                  <span
                    className={`block text-[9px] font-mono tracking-wider uppercase truncate ${
                      isSelected
                        ? catIsRed
                          ? "text-accent-red"
                          : "text-accent-cyan"
                        : "text-typography-muted"
                    }`}
                  >
                    {cat.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FRAME MAIN WORKSPACE (Split Blueprint & Integrated Submission Form) */}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT PANE: CATEGORY INTELLIGENCE & MISSION SPECS (5 Columns) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Category Header Card */}
          <div
            className={`p-5 rounded-2xl bg-background-navy/50 border ${
              isRed ? "border-accent-red/35" : "border-accent-cyan/35"
            } space-y-4`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-typography-muted">
                CATEGORY {"//"} {selectedCategory.number}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase ${
                  isRed
                    ? "bg-accent-red/15 text-accent-red border border-accent-red/30"
                    : "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30"
                }`}
              >
                {selectedCategory.badge}
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1.5">
                {selectedCategory.title}
              </h3>
              <p className="font-mono text-xs text-accent-cyan font-medium leading-relaxed">
                {selectedCategory.tagline}
              </p>
            </div>

            <p className="text-xs text-typography-secondary leading-relaxed">
              {selectedCategory.description}
            </p>

            {/* Suggested Timeline */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-typography-muted flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent-cyan" />
                <span>Target Sprint:</span>
              </span>
              <span className="text-white font-semibold px-2 py-0.5 rounded bg-background-midnight border border-white/10">
                {selectedCategory.suggestedTimeline}
              </span>
            </div>
          </div>

          {/* Popular Stack with Click-to-Add Chips */}
          <div className="p-4 rounded-xl bg-background-navy/30 border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-white uppercase tracking-wider">
                Recommended Tech &amp; Focus Domains:
              </span>
              <span className="text-[10px] font-mono text-typography-muted">
                Click to add
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedCategory.popularSkills.map((skill) => (
                <button
                  type="button"
                  key={skill}
                  onClick={() => handleAddSkill(skill)}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-background-midnight hover:bg-accent-cyan/20 border border-white/10 hover:border-accent-cyan/40 text-typography-secondary hover:text-white transition-all flex items-center gap-1 group"
                >
                  <span className="text-accent-cyan">+</span>
                  <span>{skill}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Strategic Guidance Box */}
          <div className="p-4 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold text-accent-cyan block">
                Submission Guidance for {selectedCategory.title}
              </span>
              <p className="text-[11px] text-typography-secondary leading-relaxed">
                {selectedCategory.guidancePrompt}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANE: EMBEDDED SUBMISSION TERMINAL (7 Columns) */}
        <div className="lg:col-span-7 rounded-2xl bg-background-navy/60 border border-accent-cyan/30 p-5 sm:p-7 shadow-[0_0_30px_rgba(66,217,245,0.06)] relative overflow-hidden">
          {/* SUCCESS RECEIPT STATE */}
          {submissionSuccess ? (
            <div className="py-6 text-center space-y-6 animate-fade-in">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.25)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h4 className="font-display text-xl font-bold text-white">
                  Proposal Confirmed &amp; Dispatched!
                </h4>
                <p className="font-mono text-xs text-typography-secondary max-w-md mx-auto">
                  {submissionSuccess.message}
                </p>
              </div>

              {/* Receipt Specs */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-background-midnight/80 border border-emerald-500/30 text-left font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-typography-muted">TELEMETRY ID:</span>
                  <span className="text-emerald-400 font-bold">{submissionSuccess.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Track:</span>
                  <span className="text-accent-cyan">{formData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Project / Role:</span>
                  <span className="text-white">{formData.projectTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Sender Email:</span>
                  <span className="text-white">{formData.email}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-white/10">
                  <span className="text-typography-muted">Recipient Inbox:</span>
                  <a
                    href="mailto:akshathchdev876@zohomail.in"
                    className="text-accent-cyan font-bold hover:underline"
                  >
                    akshathchdev876@zohomail.in
                  </a>
                </div>

                {submissionSuccess.emailDispatched ? (
                  <div className="mt-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Notification email successfully forwarded to Akshath&apos;s Zoho Mail.</span>
                  </div>
                ) : (
                  <div className="mt-2 p-2.5 rounded-lg bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan text-[11px] space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Direct Email Backup:</span>
                    </div>
                    <p className="text-[10px] text-typography-secondary leading-tight">
                      Click below to open your email client with this complete proposal pre-addressed to <strong>akshathchdev876@zohomail.in</strong>.
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                {submissionSuccess.mailtoUrl && (
                  <a
                    href={submissionSuccess.mailtoUrl}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-400 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Copy from My Email App</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-all shadow-[0_0_15px_rgba(66,217,245,0.25)]"
                >
                  Submit Another Proposal
                </button>
              </div>
            </div>
          ) : (
            /* ACTIVE FORM */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                    Proposal Dispatch Terminal
                  </span>
                </div>
                <span className="text-[10px] font-mono text-typography-muted">
                  Auto-synced to <strong className="text-accent-cyan">{selectedCategory.title}</strong>
                </span>
              </div>

              {/* API Error Alert */}
              {apiError && (
                <div className="p-3 rounded-lg bg-accent-red/15 border border-accent-red/40 flex items-center gap-2 text-xs text-accent-red">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{apiError}</span>
                </div>
              )}

              {/* Hidden Honeypot Field */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="hp_check_field"
                  autoComplete="off"
                  data-lpignore="true"
                  tabIndex={-1}
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              {/* Field 1 & 2: Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Full Name <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivera"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                      errors.fullName ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                  />
                  {errors.fullName && (
                    <span className="text-[10px] font-mono text-accent-red block">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Email Address <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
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

              {/* Field 3: Project or Idea Title */}
              <div className="space-y-1">
                <label className="block text-xs font-mono font-semibold text-white">
                  Project or Idea Title <span className="text-accent-cyan">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={`e.g. ${
                    selectedCategory.id === "internship"
                      ? "Creative Frontend / Applied AI Engineering Intern"
                      : selectedCategory.id === "hackathon"
                      ? "Smart Disaster SOS Beacon Platform"
                      : selectedCategory.id === "start-project"
                      ? "Decentralized AI Agents Orchestrator"
                      : "High-Impact Creative Engineering"
                  }`}
                  value={formData.projectTitle}
                  onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                    errors.projectTitle ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                />
                {errors.projectTitle && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.projectTitle}
                  </span>
                )}
              </div>

              {/* Field 4: Description */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Proposal Description <span className="text-accent-cyan">*</span>
                  </label>
                  <span className="text-[10px] font-mono text-typography-muted">
                    {formData.description.length} / 3000 chars
                  </span>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder={`Provide scope, objectives, problem statement, and expected role for ${selectedCategory.title}...`}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                    errors.description ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all resize-none`}
                />
                {errors.description && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.description}
                  </span>
                )}
              </div>

              {/* Field 5 & 6: Required Skills & Expected Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Required Skills / Stack <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next.js, Three.js, LangGraph"
                    value={formData.requiredSkills}
                    onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                      errors.requiredSkills ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                  />
                  {errors.requiredSkills && (
                    <span className="text-[10px] font-mono text-accent-red block">
                      {errors.requiredSkills}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Expected Timeline <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2–4 Weeks"
                    value={formData.expectedTimeline}
                    onChange={(e) => setFormData({ ...formData, expectedTimeline: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                      errors.expectedTimeline ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                  />
                  {errors.expectedTimeline && (
                    <span className="text-[10px] font-mono text-accent-red block">
                      {errors.expectedTimeline}
                    </span>
                  )}
                </div>
              </div>

              {/* Field 7: GitHub or Portfolio URL (Optional) */}
              <div className="space-y-1">
                <label className="block text-xs font-mono text-typography-secondary flex items-center gap-1.5">
                  <LinkIcon className="w-3.5 h-3.5 text-accent-cyan" />
                  <span>GitHub Repository or Portfolio URL (Optional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/org/repo or https://yourlink.com"
                  value={formData.portfolioUrl || ""}
                  onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg bg-background-midnight border ${
                    errors.portfolioUrl ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                />
                {errors.portfolioUrl && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.portfolioUrl}
                  </span>
                )}
              </div>

              {/* Submit Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-[10px] font-mono text-typography-muted">
                  Category: <strong className="text-accent-cyan">{selectedCategory.title}</strong>
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 disabled:opacity-50 shadow-[0_0_20px_rgba(66,217,245,0.3)] transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Transmitting Proposal...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit to AKSHATH.OS</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Owner Admin Review Modal */}
      <AdminConsoleModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}
