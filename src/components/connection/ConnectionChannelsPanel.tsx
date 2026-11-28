"use client";

import React, { useState } from "react";
import {
  Mail,
  FileText,
  Copy,
  Check,
  ExternalLink,
  MapPin,
  Clock,
  Radio,
} from "lucide-react";
import { CONNECTION_CONFIG } from "@/data/connection";
import { useRecruiter } from "@/context/RecruiterContext";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export function ConnectionChannelsPanel() {
  const [copied, setCopied] = useState(false);
  const { openRecruiter } = useRecruiter();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONNECTION_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-4">
      {/* Real Configured Availability Indicator */}
      {CONNECTION_CONFIG.isAvailableForCollaboration && (
        <div className="p-4 rounded-xl bg-[#102338]/60 border border-accent-cyan/35 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan shrink-0 mt-0.5">
            <Radio className="w-4 h-4 animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white text-sm">
                {CONNECTION_CONFIG.availabilityStatus}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
            </div>
            <p className="font-mono text-[11px] text-[#C5D0DA] mt-1 leading-relaxed">
              {CONNECTION_CONFIG.availabilitySubtext}
            </p>
          </div>
        </div>
      )}

      {/* Interactive Communication Cards */}
      <div className="space-y-2.5">
        {/* Email with 1-Click Copy */}
        <div className="p-3.5 rounded-xl bg-[#102338]/45 border border-accent-cyan/25 hover:border-accent-cyan/60 transition-all flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-[#C5D0DA] uppercase block">
                Direct Email
              </span>
              <a
                href={`mailto:${CONNECTION_CONFIG.email}`}
                className="font-mono text-xs font-semibold text-white hover:text-accent-cyan truncate block transition-colors"
              >
                {CONNECTION_CONFIG.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#05080D] hover:bg-accent-cyan/15 border border-white/15 hover:border-accent-cyan/40 text-[11px] font-mono text-white transition-colors shrink-0"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-accent-cyan" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Official Resume Card */}
        <div className="p-3.5 rounded-xl bg-[#102338]/45 border border-[#FF303B]/25 hover:border-[#FF303B]/55 transition-all flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#FF303B]/15 border border-[#FF303B]/35 flex items-center justify-center text-[#FF303B] shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-[#C5D0DA] uppercase block">
                Official Resume
              </span>
              <span className="font-mono text-xs font-semibold text-white truncate block">
                Akshath_CH_Resume.pdf
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => openRecruiter("resume")}
              className="px-2 py-1 rounded-lg bg-[#05080D] hover:bg-[#FF303B]/15 border border-white/15 hover:border-[#FF303B]/40 text-[11px] font-mono text-white transition-colors"
            >
              Preview
            </button>
            <a
              href={CONNECTION_CONFIG.resumeUrl}
              download="Akshath_CH_Resume.pdf"
              className="px-2.5 py-1 rounded-lg bg-[#FF303B]/20 hover:bg-[#FF303B]/30 border border-[#FF303B]/50 text-[#FF303B] font-mono text-[11px] font-bold transition-colors"
            >
              PDF
            </a>
          </div>
        </div>
      </div>

      {/* Social Connection Shortcuts */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CONNECTION_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-[#102338]/45 border border-white/15 hover:border-accent-cyan/55 transition-all flex items-center justify-between gap-2 group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <LinkedinIcon className="w-4 h-4 text-accent-cyan shrink-0" />
            <span className="font-mono text-xs text-white group-hover:text-accent-cyan truncate">
              LinkedIn
            </span>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-[#C5D0DA] group-hover:text-accent-cyan shrink-0" />
        </a>

        <a
          href={CONNECTION_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-[#102338]/45 border border-white/15 hover:border-accent-cyan/55 transition-all flex items-center justify-between gap-2 group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GithubIcon className="w-4 h-4 text-accent-cyan shrink-0" />
            <span className="font-mono text-xs text-white group-hover:text-accent-cyan truncate">
              GitHub
            </span>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-[#C5D0DA] group-hover:text-accent-cyan shrink-0" />
        </a>
      </div>

      {/* Location & Timezone */}
      <div className="p-3 rounded-xl bg-[#05080D]/60 border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-[#C5D0DA]">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
          <span className="truncate">{CONNECTION_CONFIG.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
          <span>{CONNECTION_CONFIG.timezone}</span>
        </div>
      </div>
    </div>
  );
}
