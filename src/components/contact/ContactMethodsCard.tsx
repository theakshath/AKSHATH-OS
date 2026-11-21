"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageSquare,
  FileText,
  Copy,
  Check,
  ExternalLink,
  MapPin,
  Clock,
  Radio,
  Sparkles,
} from "lucide-react";
import { CONTACT_CONFIG, CONTACT_METHODS } from "@/data/contact";
import { useRecruiter } from "@/context/RecruiterContext";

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

export function ContactMethodsCard() {
  const [copied, setCopied] = useState(false);
  const { openRecruiter } = useRecruiter();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Availability Status Beacon (Controlled by Config) */}
      {CONTACT_CONFIG.isAvailableForCollaboration && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white text-sm">
                {CONTACT_CONFIG.availabilityStatus}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="font-mono text-xs text-typography-secondary mt-0.5">
              {CONTACT_CONFIG.availabilitySubtext}
            </p>
          </div>
        </div>
      )}

      {/* Primary Contact Channels Grid */}
      <div className="space-y-3">
        {/* Email with 1-Click Copy */}
        <div className="p-4 rounded-xl bg-background-navy/50 border border-accent-cyan/30 hover:border-accent-cyan/60 transition-all flex items-center justify-between gap-3 group">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-typography-muted uppercase block">
                PRIMARY EMAIL CHANNEL
              </span>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-accent-cyan truncate block transition-colors"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-midnight hover:bg-accent-cyan/20 border border-white/15 hover:border-accent-cyan/40 text-xs font-mono text-white transition-all shrink-0"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-accent-cyan" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* WhatsApp Direct */}
        <a
          href={CONTACT_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-background-navy/50 border border-white/15 hover:border-emerald-500/50 transition-all flex items-center justify-between gap-3 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-typography-muted uppercase block">
                WHATSAPP DIRECT CHAT
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                {CONTACT_CONFIG.phone}
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-typography-muted group-hover:text-emerald-400 transition-colors shrink-0" />
        </a>

        {/* LinkedIn Profile */}
        <a
          href={CONTACT_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-background-navy/50 border border-white/15 hover:border-accent-cyan/50 transition-all flex items-center justify-between gap-3 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan shrink-0">
              <LinkedinIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-typography-muted uppercase block">
                LINKEDIN NETWORK
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors truncate block">
                linkedin.com/in/akshath-ch
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-typography-muted group-hover:text-accent-cyan transition-colors shrink-0" />
        </a>

        {/* GitHub Repositories */}
        <a
          href={CONTACT_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-background-navy/50 border border-white/15 hover:border-accent-cyan/50 transition-all flex items-center justify-between gap-3 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan shrink-0">
              <GithubIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-typography-muted uppercase block">
                GITHUB CODEBASES
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors truncate block">
                github.com/akshath
              </span>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-typography-muted group-hover:text-accent-cyan transition-colors shrink-0" />
        </a>

        {/* Resume Download & Interactive Center */}
        <div className="p-4 rounded-xl bg-background-navy/50 border border-accent-red/25 hover:border-accent-red/50 transition-all flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-accent-red/15 border border-accent-red/35 flex items-center justify-center text-accent-red shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-typography-muted uppercase block">
                OFFICIAL RESUME
              </span>
              <span className="font-mono text-xs sm:text-sm font-semibold text-white">
                Akshath_CH_Resume.pdf
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => openRecruiter("resume")}
              className="px-2.5 py-1 rounded-lg bg-background-midnight hover:bg-accent-red/20 border border-white/15 hover:border-accent-red/40 text-xs font-mono text-white transition-all"
            >
              Preview
            </button>
            <a
              href={CONTACT_CONFIG.resumeUrl}
              download="Akshath_CH_Resume.pdf"
              className="px-3 py-1 rounded-lg bg-accent-red/20 hover:bg-accent-red/30 border border-accent-red/50 text-accent-red font-mono text-xs font-bold transition-all"
            >
              Download
            </a>
          </div>
        </div>
      </div>

      {/* Location & Timezone Specs */}
      <div className="p-4 rounded-xl bg-background-navy/30 border border-white/10 grid grid-cols-2 gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-typography-secondary">
          <MapPin className="w-4 h-4 text-accent-cyan shrink-0" />
          <span>{CONTACT_CONFIG.location}</span>
        </div>
        <div className="flex items-center gap-2 text-typography-secondary">
          <Clock className="w-4 h-4 text-accent-cyan shrink-0" />
          <span>{CONTACT_CONFIG.timezone}</span>
        </div>
      </div>
    </div>
  );
}
