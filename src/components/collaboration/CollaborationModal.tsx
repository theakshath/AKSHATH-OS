"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Send,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  Sparkles,
  Link as LinkIcon,
  HelpCircle,
  FileText,
} from "lucide-react";
import {
  CollaborationCategory,
  CollaborationFormValues,
  CollaborationFormErrors,
} from "@/types/collaboration";
import { COLLABORATION_CATEGORIES } from "@/data/collaboration";

interface CollaborationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: CollaborationCategory | null;
}

export function CollaborationModal({
  isOpen,
  onClose,
  initialCategory,
}: CollaborationModalProps) {
  const [formData, setFormData] = useState<CollaborationFormValues>({
    fullName: "",
    email: "",
    category: initialCategory ? initialCategory.title : COLLABORATION_CATEGORIES[0].title,
    projectTitle: "",
    description: "",
    requiredSkills: "",
    expectedTimeline: initialCategory ? initialCategory.suggestedTimeline : "2 – 4 Weeks",
    portfolioUrl: "",
    honeypot: "", // hidden anti-spam
  });

  const [errors, setErrors] = useState<CollaborationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    id: string;
    createdAt: string;
    message: string;
  } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // Sync category when initialCategory changes
  useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({
        ...prev,
        category: initialCategory.title,
        expectedTimeline: prev.expectedTimeline || initialCategory.suggestedTimeline,
      }));
    }
  }, [initialCategory]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Selected category metadata
  const currentCategory =
    COLLABORATION_CATEGORIES.find((c) => c.title === formData.category) ||
    COLLABORATION_CATEGORIES[0];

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
      });
      setIsSubmitting(false);
    } catch (err) {
      console.error("Submission failed:", err);
      setApiError(
        "Network connection error. Could not reach AKSHATH.OS collaboration service."
      );
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionSuccess(null);
    setApiError(null);
    setFormData({
      fullName: "",
      email: "",
      category: initialCategory ? initialCategory.title : COLLABORATION_CATEGORIES[0].title,
      projectTitle: "",
      description: "",
      requiredSkills: "",
      expectedTimeline: initialCategory ? initialCategory.suggestedTimeline : "2 – 4 Weeks",
      portfolioUrl: "",
      honeypot: "",
    });
    setErrors({});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl bg-background-midnight/95 border border-accent-cyan/35 shadow-[0_0_50px_rgba(66,217,245,0.15)] overflow-hidden">
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-background-navy/80 border-b border-accent-cyan/20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-white text-base sm:text-lg">
                  SUBMIT COLLABORATION PROPOSAL
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                  AKSHATH.OS
                </span>
              </div>
              <p className="font-mono text-[11px] text-typography-muted">
                Direct transmission to Akshath CH {"//"} Secure backend storage
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-typography-secondary hover:text-white hover:bg-white/10 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-accent-cyan" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* SUCCESS CONFIRMATION RECEIPT */}
          {submissionSuccess ? (
            <div className="space-y-6 py-4 text-center animate-fade-in">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.25)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-xl font-bold text-white">
                  Proposal Successfully Transmitted!
                </h4>
                <p className="font-mono text-xs text-typography-secondary max-w-md mx-auto leading-relaxed">
                  {submissionSuccess.message}
                </p>
              </div>

              {/* Cryptographic Transmission Receipt */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-background-navy/60 border border-emerald-500/30 text-left font-mono text-xs space-y-2">
                <div className="flex justify-between text-typography-muted border-b border-white/10 pb-2">
                  <span>DISPATCH TELEMETRY:</span>
                  <span className="text-emerald-400 font-bold">CONFIRMED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Tracking ID:</span>
                  <span className="text-white font-semibold">{submissionSuccess.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Category:</span>
                  <span className="text-accent-cyan">{formData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Project:</span>
                  <span className="text-white">{formData.projectTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Contact:</span>
                  <span className="text-white">{formData.email}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-background-navy border border-white/20 text-xs font-mono text-white hover:border-accent-cyan/50 transition-all"
                >
                  Submit Another Proposal
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight text-xs font-mono font-bold hover:bg-accent-cyan/90 transition-all"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          ) : (
            /* SUBMISSION FORM */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Category Guidance Alert */}
              <div className="p-3.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-start gap-3 text-xs">
                <Sparkles className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono font-semibold text-accent-cyan">
                    Category Focus: {currentCategory.title}
                  </span>
                  <p className="text-typography-secondary text-[11px] mt-0.5">
                    {currentCategory.guidancePrompt}
                  </p>
                </div>
              </div>

              {/* General Error Banner */}
              {apiError && (
                <div className="p-3.5 rounded-xl bg-accent-red/15 border border-accent-red/40 flex items-center gap-3 text-xs text-accent-red animate-shake">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{apiError}</span>
                </div>
              )}

              {/* Honeypot Spam Protection Field (Hidden from humans) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url_hp">Leave empty</label>
                <input
                  type="text"
                  id="website_url_hp"
                  name="website_url_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              {/* Row 1: Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Full Name <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivera"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
                      errors.fullName ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                  />
                  {errors.fullName && (
                    <span className="text-[10px] font-mono text-accent-red block">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Email Address <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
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

              {/* Row 2: Category Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-semibold text-white">
                  Collaboration Category <span className="text-accent-cyan">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-background-navy border border-white/15 text-white font-mono text-xs focus:border-accent-cyan focus:outline-none transition-all"
                >
                  {COLLABORATION_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.title}>
                      {cat.number} {"//"} {cat.title} ({cat.badge})
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 3: Project or Idea Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-semibold text-white">
                  Project or Idea Title <span className="text-accent-cyan">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Autonomous Satellite Telemetry Visualizer"
                  value={formData.projectTitle}
                  onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
                    errors.projectTitle ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                />
                {errors.projectTitle && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.projectTitle}
                  </span>
                )}
              </div>

              {/* Row 4: Description */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Detailed Proposal Description <span className="text-accent-cyan">*</span>
                  </label>
                  <span className="text-[10px] font-mono text-typography-muted">
                    {formData.description.length} / 3000 chars
                  </span>
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide context regarding the project goals, current status, user audience, and Akshath's involvement..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
                    errors.description ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all resize-none`}
                />
                {errors.description && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.description}
                  </span>
                )}
              </div>

              {/* Row 5: Required Skills & Expected Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Required Skills / Stack <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next.js, Three.js, LangGraph"
                    value={formData.requiredSkills}
                    onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
                      errors.requiredSkills ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                    } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                  />
                  {/* Skill suggestion chips */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {currentCategory.popularSkills.slice(0, 3).map((skill) => (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => {
                          const current = formData.requiredSkills ? formData.requiredSkills + ", " : "";
                          if (!formData.requiredSkills.includes(skill)) {
                            setFormData({ ...formData, requiredSkills: current + skill });
                          }
                        }}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 hover:bg-accent-cyan/15 hover:text-accent-cyan text-typography-muted border border-white/10 transition-colors"
                      >
                        + {skill}
                      </button>
                    ))}
                  </div>
                  {errors.requiredSkills && (
                    <span className="text-[10px] font-mono text-accent-red block">
                      {errors.requiredSkills}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-semibold text-white">
                    Expected Timeline <span className="text-accent-cyan">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2–4 Weeks / 36hr Hackathon"
                    value={formData.expectedTimeline}
                    onChange={(e) => setFormData({ ...formData, expectedTimeline: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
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

              {/* Row 6: GitHub or Portfolio URL (Optional) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-typography-secondary flex items-center gap-1.5">
                  <LinkIcon className="w-3.5 h-3.5 text-accent-cyan" />
                  <span>GitHub Repository or Portfolio URL (Optional)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/your-org/repo or https://yourproduct.io"
                  value={formData.portfolioUrl || ""}
                  onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-background-navy/60 border ${
                    errors.portfolioUrl ? "border-accent-red" : "border-white/15 focus:border-accent-cyan"
                  } text-white font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent-cyan transition-all`}
                />
                {errors.portfolioUrl && (
                  <span className="text-[10px] font-mono text-accent-red block">
                    {errors.portfolioUrl}
                  </span>
                )}
              </div>

              {/* Form Action Buttons */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] font-mono text-typography-muted flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Verified Safe Transmission • No Public Exposure</span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-background-navy border border-white/15 text-typography-secondary hover:text-white font-mono text-xs transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 disabled:opacity-50 shadow-[0_0_20px_rgba(66,217,245,0.3)] transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Transmitting Proposal...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit to AKSHATH.OS</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
