"use client";

import React, { useEffect } from "react";
import {
  X,
  Briefcase,
  FileText,
  Code2,
  Award,
  GraduationCap,
  Mail,
  ExternalLink,
  Download,
  Clock,
  Sparkles,
  Layers,
  Cpu,
  Trophy,
  CheckCircle2,
  ChevronRight,
  Printer,
} from "lucide-react";
import { useRecruiter, RecruiterTab } from "@/context/RecruiterContext";
import { RECRUITER_PROFILE } from "@/data/recruiter";
import { REAL_PROJECTS_DATA } from "@/data/projects";
import { HACKATHONS_DATA } from "@/data/hackathons";
import { CERTIFICATES_DATA } from "@/data/certifications";
import { ResumeViewer } from "@/components/recruiter/ResumeViewer";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export function RecruiterModal() {
  const { isOpen, activeTab, closeRecruiter, setActiveTab } = useRecruiter();

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeRecruiter();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeRecruiter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      {/* Outer Holographic Container */}
      <div className="relative w-full max-w-6xl h-[92vh] flex flex-col rounded-2xl bg-background-midnight/95 border border-accent-cyan/35 shadow-[0_0_50px_rgba(66,217,245,0.15)] overflow-hidden">
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

        {/* Header HUD Bar */}
        <div className="shrink-0 relative z-10 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-background-navy/80 border-b border-accent-cyan/20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_12px_rgba(66,217,245,0.3)]">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-white text-base sm:text-lg tracking-wide">
                  RECRUITER MODE &amp; RESUME CENTER
                </h2>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  CANDIDATE DOSSIER
                </span>
              </div>
              <p className="font-mono text-xs text-typography-muted">
                Akshath CH // Full-Stack Developer &amp; AI Application Developer
              </p>
            </div>
          </div>

          {/* Close / Return to 3D Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={closeRecruiter}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-midnight border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/50 font-mono text-xs transition-all"
            >
              <span className="hidden md:inline">Exit to 3D Mode</span>
              <X className="w-4 h-4 text-accent-cyan" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <div className="shrink-0 relative z-10 flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2.5 bg-background-midnight/90 border-b border-white/10 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("quick")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "quick"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>30s Quick View</span>
          </button>

          <button
            onClick={() => setActiveTab("resume")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "resume"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume Center</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </button>

          <button
            onClick={() => setActiveTab("skills")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "skills"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Skills Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "projects"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Selected Projects</span>
          </button>

          <button
            onClick={() => setActiveTab("achievements")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "achievements"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Hackathons &amp; Vault</span>
          </button>

          <button
            onClick={() => setActiveTab("contact")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all ${
              activeTab === "contact"
                ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-[0_0_12px_rgba(66,217,245,0.2)]"
                : "text-typography-secondary hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education &amp; Contact</span>
          </button>
        </div>

        {/* Scrollable Content Viewport */}
        <div className="flex-1 min-h-0 relative z-0 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* TAB 1: 30-SECOND QUICK VIEW */}
          {activeTab === "quick" && (
            <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
              {/* Executive TL;DR Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-background-navy/80 via-background-midnight/90 to-background-navy/80 border border-accent-cyan/30 shadow-[0_0_30px_rgba(66,217,245,0.06)] relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-widest text-accent-cyan font-semibold">
                      RECRUITER 30-SECOND EXECUTIVE BRIEF
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-typography-secondary">
                    Reading Time: ~30 seconds
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                  {RECRUITER_PROFILE.name} —{" "}
                  <span className="text-accent-cyan">Full-Stack Developer</span> &amp;{" "}
                  <span className="text-white">AI Application Developer</span>
                </h3>
                <p className="text-sm sm:text-base text-typography-secondary leading-relaxed mb-4">
                  {RECRUITER_PROFILE.quickView.tldr}
                </p>

                {/* Target Roles Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <span className="text-xs font-mono text-typography-muted">Target Roles:</span>
                  {RECRUITER_PROFILE.quickView.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4 Telemetry Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {RECRUITER_PROFILE.quickView.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-background-navy/50 border border-accent-cyan/20 hover:border-accent-cyan/40 transition-all text-center"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
                      <span className="text-accent-cyan">{m.value}</span>
                    </div>
                    <div className="font-mono text-xs font-semibold text-white mb-0.5">
                      {m.label}
                    </div>
                    <div className="font-mono text-[11px] text-typography-muted">
                      {m.highlight}
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Strengths & Primary Stack Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Key Strengths */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                    <Sparkles className="w-4 h-4" />
                    <span>Key Engineering Strengths</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-typography-secondary">
                    {RECRUITER_PROFILE.quickView.keyStrengths.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Core Stack */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                    <Cpu className="w-4 h-4" />
                    <span>Primary Tech Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.quickView.primaryStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-background-midnight border border-accent-cyan/30 text-white shadow-[0_0_10px_rgba(66,217,245,0.05)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Quick CTAs */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => setActiveTab("resume")}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-all shadow-[0_0_15px_rgba(66,217,245,0.3)]"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Open Resume Center</span>
                    </button>
                    <a
                      href="mailto:akshathchdev876@zohomail.in"
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-background-midnight border border-white/20 text-white font-mono text-xs hover:border-accent-cyan/50 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-accent-cyan" />
                      <span>Contact Akshath</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RESUME CENTER */}
          {activeTab === "resume" && (
            <div className="max-w-5xl mx-auto space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-background-navy/50 border border-accent-cyan/20">
                <div>
                  <h3 className="font-display font-semibold text-white text-base">
                    Official Candidate Resume Center
                  </h3>
                  <p className="font-mono text-xs text-typography-muted">
                    Embedded interactive viewer with verified document download &amp; browser print capabilities.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-typography-secondary">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Actual PDF Verified</span>
                </div>
              </div>

              {/* Embedded Resume Viewer */}
              <ResumeViewer
                pdfUrl={RECRUITER_PROFILE.resumePdfUrl}
                downloadFilename="Akshath_CH_Resume.pdf"
              />
            </div>
          )}

          {/* TAB 3: SKILLS MATRIX */}
          {activeTab === "skills" && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
              <div className="p-4 rounded-xl bg-background-navy/50 border border-accent-cyan/20">
                <h3 className="font-display font-semibold text-white text-base mb-1">
                  Technical Competency Matrix
                </h3>
                <p className="font-mono text-xs text-typography-muted">
                  Full-stack engineering capabilities categorized by architecture layer and production readiness.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Frontend */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">
                      💻 Frontend Engineering
                    </span>
                    <span className="text-[10px] font-mono text-typography-muted">CORE SPECIALTY</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.skills.frontend.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-background-midnight border border-accent-cyan/25 text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3D & Animation */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">
                      🌌 Animation &amp; 3D WebGL
                    </span>
                    <span className="text-[10px] font-mono text-typography-muted">HIGH IMPACT</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.skills.animation3d.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-background-midnight border border-accent-cyan/25 text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backend & Full-Stack */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">
                      ⚙️ Full-Stack &amp; Backend
                    </span>
                    <span className="text-[10px] font-mono text-typography-muted">APIs &amp; DATA</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.skills.fullstackBackend.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-background-midnight border border-accent-cyan/25 text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI & Multi-Agent */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">
                      🤖 AI &amp; Multi-Agent Systems
                    </span>
                    <span className="text-[10px] font-mono text-typography-muted">LANGGRAPH</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.skills.aiAndAgents.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-background-midnight border border-accent-cyan/25 text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DevOps & Tools */}
                <div className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan font-bold">
                      🛠️ Dev Tools, Cloud &amp; Workflow
                    </span>
                    <span className="text-[10px] font-mono text-typography-muted">VERIFIED</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {RECRUITER_PROFILE.skills.toolsAndDevOps.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-background-midnight border border-white/15 text-typography-secondary"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SELECTED PROJECTS */}
          {activeTab === "projects" && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
              <div className="p-4 rounded-xl bg-background-navy/50 border border-accent-cyan/20 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-white text-base mb-1">
                    Selected Flagship Projects
                  </h3>
                  <p className="font-mono text-xs text-typography-muted">
                    Production web platforms engineered by Akshath with live deployments and codebases.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                  4 Active Systems
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {REAL_PROJECTS_DATA.map((project) => (
                  <div
                    key={project.id}
                    className="p-5 rounded-xl bg-background-navy/40 border border-white/10 hover:border-accent-cyan/40 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-accent-cyan font-bold">
                          {project.number} {"//"} {project.badge}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {project.status}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-white">
                        {project.title}
                      </h4>
                      <p className="font-mono text-xs text-typography-muted line-clamp-2">
                        {project.tagline}
                      </p>
                      <p className="text-xs text-typography-secondary line-clamp-3">
                        {project.overview}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-background-midnight text-white border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/25 border border-accent-cyan/40 text-xs font-mono font-medium transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-midnight border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/40 text-xs font-mono transition-all"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: HACKATHONS & CERTIFICATIONS */}
          {activeTab === "achievements" && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
              {/* Hackathons Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                  <Trophy className="w-4 h-4" />
                  <span>National Hackathons &amp; Competitive Engineering</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {HACKATHONS_DATA.map((h) => (
                    <div
                      key={h.id}
                      className="p-5 rounded-xl bg-background-navy/40 border border-white/10 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-accent-cyan font-semibold">
                          {h.event}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                          {h.achievement}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-white text-base">
                          {h.project.name}
                        </h4>
                        <p className="font-mono text-xs text-typography-muted">
                          {h.organizer} • {h.location} ({h.date})
                        </p>
                      </div>
                      <p className="text-xs text-typography-secondary line-clamp-3">
                        {h.project.description}
                      </p>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-typography-muted">
                          Team: {h.team}
                        </span>
                        {h.project.projectUrl && (
                          <a
                            href={h.project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs font-mono text-accent-cyan hover:underline"
                          >
                            <span>Inspect</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Badges */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                  <Award className="w-4 h-4" />
                  <span>Verifiable Industry Certifications &amp; Credly Badges</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {CERTIFICATES_DATA.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-4 rounded-xl bg-background-navy/30 border border-white/10 space-y-2 hover:border-accent-cyan/30 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-typography-muted uppercase">
                          {cert.category}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400">
                          {cert.issueDate}
                        </span>
                      </div>
                      <h5 className="font-display text-sm font-semibold text-white leading-snug line-clamp-2">
                        {cert.name}
                      </h5>
                      <p className="font-mono text-[11px] text-typography-muted">
                        {cert.issuer}
                      </p>
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-accent-cyan hover:underline pt-1"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: EDUCATION & CONTACT */}
          {activeTab === "contact" && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Education Card */}
                <div className="p-6 rounded-xl bg-background-navy/50 border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    <span>Education Background</span>
                  </div>

                  {RECRUITER_PROFILE.education.map((edu, idx) => (
                    <div key={idx} className="space-y-3">
                      <div>
                        <h4 className="font-display text-lg font-bold text-white">
                          {edu.degree}
                        </h4>
                        <div className="font-mono text-xs text-accent-cyan font-semibold">
                          {edu.field}
                        </div>
                        <p className="font-mono text-xs text-typography-muted mt-1">
                          {edu.institution} • {edu.location}
                        </p>
                        <div className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-typography-secondary">
                          {edu.timeline} ({edu.status})
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-typography-secondary pt-2 border-t border-white/10">
                        {edu.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-accent-cyan">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <a
                          href="#academic"
                          onClick={closeRecruiter}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold transition-colors"
                        >
                          <span>View Full Academic Profile</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contact Card */}
                <div className="p-6 rounded-xl bg-background-navy/50 border border-white/10 space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                      <Mail className="w-4 h-4" />
                      <span>Direct Contact &amp; Channels</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-background-midnight border border-white/10">
                        <Mail className="w-4 h-4 text-accent-cyan shrink-0" />
                        <div>
                          <div className="text-[10px] font-mono text-typography-muted">EMAIL</div>
                          <a
                            href={`mailto:${RECRUITER_PROFILE.email}`}
                            className="font-mono text-xs text-white hover:text-accent-cyan transition-colors"
                          >
                            {RECRUITER_PROFILE.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-background-midnight border border-white/10">
                        <LinkedinIcon className="w-4 h-4 text-accent-cyan shrink-0" />
                        <div>
                          <div className="text-[10px] font-mono text-typography-muted">LINKEDIN</div>
                          <a
                            href={RECRUITER_PROFILE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-white hover:text-accent-cyan transition-colors flex items-center gap-1"
                          >
                            <span>linkedin.com/in/akshath-ch</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-background-midnight border border-white/10">
                        <div className="text-[10px] font-mono text-typography-muted">LOCATION</div>
                        <div className="font-mono text-xs text-white">
                          {RECRUITER_PROFILE.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2">
                    <a
                      href={RECRUITER_PROFILE.resumePdfUrl}
                      download="Akshath_CH_Resume.pdf"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Resume</span>
                    </a>
                    <a
                      href={`mailto:${RECRUITER_PROFILE.email}?subject=Collaboration%20Inquiry%20via%20AKSHATH.OS`}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-background-midnight border border-white/20 text-white font-mono text-xs hover:border-accent-cyan/50 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-accent-cyan" />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="shrink-0 relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-background-navy/90 border-t border-accent-cyan/20 text-xs font-mono text-typography-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan" />
            <span>AKSHATH.OS Candidate Telemetry // Verified Portfolio Record</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("resume")}
              className="text-typography-secondary hover:text-white transition-colors"
            >
              Resume Center
            </button>
            <span>•</span>
            <button
              onClick={closeRecruiter}
              className="text-accent-cyan hover:underline"
            >
              Back to 3D Interface [Esc]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
