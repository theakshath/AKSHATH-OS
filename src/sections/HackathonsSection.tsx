"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  Calendar,
  Sparkles,
  MapPin,
  Flame,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Code2,
} from "lucide-react";
import { HACKATHONS_DATA, HackathonItem } from "@/data/hackathons";
import { HackathonCard } from "@/components/hackathons/HackathonCard";
import { HackathonCertModal } from "@/components/hackathons/HackathonCertModal";
import { HackathonProjectModal } from "@/components/hackathons/HackathonProjectModal";
import { AmbientGlow } from "@/components/ui/HoloEffects";

export function HackathonsSection() {
  const [selectedCertHackathon, setSelectedCertHackathon] = useState<HackathonItem | null>(null);
  const [selectedProjectHackathon, setSelectedProjectHackathon] = useState<HackathonItem | null>(null);

  return (
    <section
      id="hackathons"
      className="relative py-24 sm:py-32 overflow-hidden bg-background-midnight scroll-mt-16"
    >
      {/* Anchor for #competitions */}
      <div id="competitions" className="absolute -top-16" />

      {/* Ambient Lighting Accents */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-10 left-1/4 -translate-x-1/2 pointer-events-none opacity-30"
      />
      <AmbientGlow
        color="red"
        size="sm"
        intensity="subtle"
        className="bottom-1/3 right-10 pointer-events-none opacity-25"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* ========================================================
            TOP EYEBROW & SECTION HEADER
           ======================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent-cyan/15 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5] animate-pulse" />
            <span className="text-accent-cyan font-bold tracking-wider">
              {"// 06. HACKATHONS & COMPETITIONS"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-typography-muted">
            <span className="text-white font-medium">DOMAIN:</span>
            <span className="text-accent-cyan font-semibold">RAPID PROTOTYPING & CRISIS AI</span>
            <span className="px-2 py-0.5 rounded-full bg-accent-cyan/15 border border-accent-cyan/30 text-accent-cyan font-mono text-[10px]">
              ● VERIFIED SUBMISSIONS
            </span>
          </div>
        </div>

        {/* Section Heading & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COMPETITIVE INNOVATION LAB</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-none">
              HACKATHONS &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-cyan drop-shadow-[0_0_25px_rgba(66,217,245,0.4)]">
                COMPETITIONS
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-typography-secondary leading-relaxed">
              High-intensity technical hackathons where I engineered crisis response systems and adaptive educational AI co-pilots under strict time constraints alongside elite developer squads.
            </p>
          </div>

          {/* Chronological Stats Counter */}
          <div className="flex items-center gap-3 bg-background-navy/60 p-2.5 rounded-2xl border border-accent-cyan/25 backdrop-blur-md font-mono text-xs shrink-0 shadow-holo-card">
            <div className="px-3 py-1.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-center">
              <div className="text-accent-cyan font-bold text-base leading-none">2</div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">National Events</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="px-3 py-1.5 rounded-xl bg-[#FF303B]/10 border border-[#FF303B]/30 text-center">
              <div className="text-[#FF303B] font-bold text-base leading-none">Top 72</div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">Finalist Cut</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="px-3 py-1.5 rounded-xl bg-emerald-400/10 border border-emerald-400/30 text-center">
              <div className="text-emerald-400 font-bold text-base leading-none">100%</div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">Verified Proof</div>
            </div>
          </div>
        </div>

        {/* ========================================================
            CHRONOLOGICAL TIMELINE TRACK (Visual Milestone Tracker)
           ======================================================== */}
        <div className="bg-background-midnight/80 border border-accent-cyan/20 rounded-2xl p-4 sm:p-5 font-mono text-xs shadow-holo-card">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <span className="text-typography-muted flex items-center gap-1.5 font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
              <span>2026 Competition Timeline Progression</span>
            </span>
            <span className="text-accent-cyan text-[11px]">
              KLE Tech Belagavi → RVITM Bengaluru
            </span>
          </div>

          {/* Timeline Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
            {/* Step 1 */}
            <div className="flex items-start gap-3 bg-background-navy/30 p-3 rounded-xl border border-white/5">
              <div className="w-7 h-7 rounded-lg bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan flex items-center justify-center font-bold shrink-0">
                01
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">Hack Genesis 2026</span>
                  <span className="text-[10px] text-accent-cyan px-1.5 py-0.2 rounded bg-accent-cyan/10 border border-accent-cyan/30">
                    7–8 Aug 2026
                  </span>
                </div>
                <div className="text-typography-secondary text-[11px]">
                  First offline national hackathon • Built <span className="text-white font-semibold">RescueAI</span> for crisis dispatch.
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3 bg-background-navy/30 p-3 rounded-xl border border-white/5">
              <div className="w-7 h-7 rounded-lg bg-[#FF303B]/15 border border-[#FF303B]/40 text-[#FF303B] flex items-center justify-center font-bold shrink-0">
                02
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">Hackering 2.0</span>
                  <span className="text-[10px] text-[#FF303B] px-1.5 py-0.2 rounded bg-[#FF303B]/10 border border-[#FF303B]/30">
                    8–10 Oct 2026
                  </span>
                </div>
                <div className="text-typography-secondary text-[11px]">
                  Final Round selection (72 teams) • Built <span className="text-white font-semibold">EduPilot AI</span> adaptive co-pilot.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            HACKATHON EVENT CARDS GRID
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {HACKATHONS_DATA.map((hackathon) => (
            <HackathonCard
              key={hackathon.id}
              hackathon={hackathon}
              onOpenCertificate={(item) => setSelectedCertHackathon(item)}
              onOpenProject={(item) => setSelectedProjectHackathon(item)}
            />
          ))}
        </div>

        {/* Footer Architecture Banner */}
        <div className="rounded-2xl bg-[#05080D]/90 border border-accent-cyan/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3 text-typography-secondary">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold block">
                COMPETITIVE ENGINEERING ARCHIVE
              </span>
              <span className="text-typography-muted text-[11px]">
                Both hackathon project repositories and live deployments are fully verified and linked.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-typography-muted text-[11px]">
              GROUND TRUTH TELEMETRY {"//"} VERIFIED PARTICIPATION PROOF
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Enlarged Certificate Modal */}
      <HackathonCertModal
        hackathon={selectedCertHackathon}
        onClose={() => setSelectedCertHackathon(null)}
      />

      {/* Interactive Project Architecture Modal */}
      <HackathonProjectModal
        hackathon={selectedProjectHackathon}
        onClose={() => setSelectedProjectHackathon(null)}
      />
    </section>
  );
}
