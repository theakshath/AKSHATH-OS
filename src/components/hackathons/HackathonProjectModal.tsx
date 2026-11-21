"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Users,
  Layers,
  Sparkles,
  Calendar,
  MapPin,
  Building,
  CheckCircle2,
  Terminal,
  Cpu,
} from "lucide-react";
import { HackathonItem } from "@/data/hackathons";
import { HoloButton } from "@/components/ui/HoloButton";

interface HackathonProjectModalProps {
  hackathon: HackathonItem | null;
  onClose: () => void;
}

export function HackathonProjectModal({ hackathon, onClose }: HackathonProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!hackathon) return null;

  const isRed = hackathon.project.accent === "red";
  const accentColor = isRed ? "#FF303B" : "#42D9F5";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030708]/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#05080D] border border-accent-cyan/40 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(66,217,245,0.2)] overflow-hidden z-10"
        >
          {/* Corner Cyber Brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-cyan pointer-events-none z-20" />

          {/* Top Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#030708]/95 border-b border-accent-cyan/20">
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                  isRed
                    ? "bg-[#FF303B]/10 border-[#FF303B]/40 text-[#FF303B]"
                    : "bg-[#42D9F5]/10 border-[#42D9F5]/40 text-[#42D9F5]"
                }`}
              >
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-typography-muted">PROJECT ARCHITECTURE:</span>
                  <span
                    className={`font-bold uppercase ${
                      isRed ? "text-[#FF303B]" : "text-accent-cyan"
                    }`}
                  >
                    {hackathon.project.name}
                  </span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-wide">
                  {hackathon.event}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-typography-muted hover:text-accent-red hover:bg-accent-red/10 transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {/* Tagline & Rationale Banner */}
            <div className="rounded-xl bg-background-midnight/90 border border-white/10 p-4 space-y-2">
              <span className="font-mono text-xs text-accent-cyan font-bold uppercase tracking-wider block">
                {"//"} Mission Briefing & Purpose
              </span>
              <p className="font-display text-base font-bold text-white leading-snug">
                {hackathon.project.tagline}
              </p>
              <p className="font-sans text-xs sm:text-sm text-typography-secondary leading-relaxed pt-1">
                {hackathon.project.description}
              </p>
            </div>

            {/* Architecture Features */}
            <div className="space-y-2">
              <span className="font-mono text-xs text-white font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
                <span>Implemented System Capabilities:</span>
              </span>
              <div className="space-y-1.5">
                {hackathon.project.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="flex items-start gap-2 p-2 rounded-lg bg-background-navy/30 border border-white/5 font-sans text-xs text-typography-secondary"
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                        isRed ? "text-[#FF303B]" : "text-accent-cyan"
                      }`}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Badges */}
            <div className="space-y-2">
              <span className="font-mono text-xs text-typography-muted uppercase tracking-wider block">
                Stack & Integrations
              </span>
              <div className="flex flex-wrap gap-1.5">
                {hackathon.project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-xs text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Team Roster & Organization Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs pt-1">
              {/* Team Members */}
              <div className="bg-background-navy/40 p-3.5 rounded-xl border border-white/5 space-y-2">
                <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <span className="text-typography-muted flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-accent-cyan" />
                    Squad:
                  </span>
                  <span className="text-white font-bold">{hackathon.team}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {hackathon.teamMembers.map((member, mIdx) => (
                    <span
                      key={mIdx}
                      className={`px-2 py-0.5 rounded text-[11px] ${
                        member === "Akshath CH"
                          ? "bg-accent-cyan/20 border border-accent-cyan/50 text-accent-cyan font-bold"
                          : "bg-white/5 border border-white/10 text-typography-secondary"
                      }`}
                    >
                      {member}
                    </span>
                  ))}
                </div>
              </div>

              {/* Event Location & Date */}
              <div className="bg-background-navy/40 p-3.5 rounded-xl border border-white/5 space-y-2">
                <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <span className="text-typography-muted flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
                    Venue:
                  </span>
                  <span className="text-white font-medium">{hackathon.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-typography-muted flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                    Timeline:
                  </span>
                  <span className="text-accent-cyan font-medium">{hackathon.dateRange}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="px-5 py-3.5 bg-[#030708]/95 border-t border-accent-cyan/20 flex items-center justify-between">
            <span className="font-mono text-[11px] text-typography-muted">
              STATUS: <span className="text-accent-cyan font-bold">VERIFIED SUBMISSION</span>
            </span>
            <div className="flex items-center gap-2">
              <a
                href={hackathon.project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <HoloButton
                  variant="primary"
                  size="sm"
                  glow
                  icon={<ExternalLink className="w-3.5 h-3.5" />}
                >
                  Open {hackathon.project.name}
                </HoloButton>
              </a>
              <HoloButton variant="outline" size="sm" onClick={onClose}>
                Close
              </HoloButton>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
