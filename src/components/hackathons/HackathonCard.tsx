"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Trophy,
  ExternalLink,
  Calendar,
  MapPin,
  Building,
  Users,
  Eye,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { HackathonItem } from "@/data/hackathons";

interface HackathonCardProps {
  hackathon: HackathonItem;
  onOpenCertificate: (item: HackathonItem) => void;
  onOpenProject: (item: HackathonItem) => void;
}

export function HackathonCard({
  hackathon,
  onOpenCertificate,
  onOpenProject,
}: HackathonCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isRed = hackathon.project.accent === "red";

  const glowStyle = isRed
    ? "group-hover:border-[#FF303B]/70 group-hover:shadow-[0_0_35px_rgba(255,48,59,0.25)]"
    : "group-hover:border-[#42D9F5]/70 group-hover:shadow-[0_0_35px_rgba(66,217,245,0.25)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.012 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col justify-between rounded-2xl bg-[#05080D]/95 border border-accent-cyan/25 backdrop-blur-2xl p-6 overflow-hidden transition-all duration-300 ${glowStyle}`}
    >
      {/* Corner Cyber Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-cyan/50 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/50 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-cyan/50 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-cyan/50 group-hover:border-accent-cyan transition-colors" />

      {/* Top Header: Timeline Badge, Event Tagline, Achievement Pill */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="font-bold text-accent-cyan uppercase tracking-wider">
            {"//"} {hackathon.date} {"//"} {hackathon.number}
          </span>
        </div>

        <div
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border ${
            isRed
              ? "bg-[#FF303B]/15 text-[#FF303B] border-[#FF303B]/40"
              : "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/40"
          }`}
        >
          {hackathon.achievement}
        </div>
      </div>

      {/* Event Title & Organizer Info */}
      <div className="space-y-1 mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-2xl font-black text-white group-hover:text-accent-cyan transition-colors tracking-tight">
            {hackathon.event}
          </h3>
          <span className="text-[10px] font-mono text-typography-muted px-2 py-0.5 rounded bg-white/5 border border-white/10">
            {hackathon.edition}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs font-mono text-typography-muted pt-1">
          <span className="flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
            <span className="text-typography-secondary">{hackathon.organizer}</span>
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
            <span className="text-white font-medium">{hackathon.location}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
            <span className="text-accent-cyan">{hackathon.dateRange}</span>
          </span>
        </div>
      </div>

      {/* Split Interactive Deck: Certificate Thumbnail & Project Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5 items-stretch">
        {/* Left Column (5 cols): Certificate Clickable Thumbnail */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div
            onClick={() => onOpenCertificate(hackathon)}
            className="group/thumb relative cursor-pointer w-full aspect-[16/11] rounded-xl overflow-hidden border border-accent-cyan/30 bg-black/60 shadow-lg transition-transform duration-300 group-hover/thumb:scale-[1.02]"
          >
            <Image
              src={hackathon.certificateImage}
              alt={`${hackathon.event} Certificate`}
              fill
              sizes="(max-width: 768px) 100vw, 360px"
              className="object-contain p-1"
            />

            {/* Hover Enlarged View Action Hint */}
            <div className="absolute inset-0 bg-[#030708]/80 backdrop-blur-xs opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity duration-200">
              <div className="px-3 py-1.5 rounded-lg bg-accent-cyan/20 border border-accent-cyan text-accent-cyan font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(66,217,245,0.4)]">
                <Eye className="w-3.5 h-3.5" />
                <span>Enlarge Certificate</span>
              </div>
            </div>

            {/* Verified Certificate Ribbon */}
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-background-midnight/90 border border-white/10 font-mono text-[9px] text-typography-muted flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-accent-cyan" />
              <span>OFFICIAL PROOF</span>
            </div>
          </div>

          {/* Quick Team Roster Underneath */}
          <div className="mt-3 bg-background-navy/30 rounded-xl p-2.5 border border-white/5 font-mono text-[11px]">
            <div className="flex items-center justify-between text-typography-muted mb-1">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-accent-cyan" />
                Squad:
              </span>
              <span className="text-white font-bold">{hackathon.team}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {hackathon.teamMembers.map((member, mIdx) => (
                <span
                  key={mIdx}
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    member === "Akshath CH"
                      ? "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 font-bold"
                      : "bg-white/5 text-typography-secondary"
                  }`}
                >
                  {member}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Project Overview & Key Features */}
        <div className="md:col-span-7 flex flex-col justify-between bg-background-midnight/70 rounded-xl border border-white/5 p-4 space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5">
                <Cpu
                  className={`w-4 h-4 ${
                    isRed ? "text-[#FF303B]" : "text-accent-cyan"
                  }`}
                />
                <span className="font-mono text-xs text-typography-muted uppercase">
                  Project Developed:
                </span>
              </div>
              <span className="text-[10px] font-mono text-typography-muted">
                {hackathon.project.techStack.slice(0, 2).join(" • ")}
              </span>
            </div>

            <h4
              className={`font-display text-lg font-black tracking-tight ${
                isRed ? "text-white" : "text-white"
              }`}
            >
              {hackathon.project.name}
            </h4>

            <p className="font-sans text-xs text-typography-secondary leading-relaxed line-clamp-2 mt-1">
              {hackathon.project.description}
            </p>
          </div>

          {/* Core Features Preview (First 3 items) */}
          <div className="space-y-1.5 py-2 border-y border-white/5">
            <span className="font-mono text-[10px] text-accent-cyan uppercase tracking-wider block">
              Core Capabilities:
            </span>
            {hackathon.project.features.slice(0, 3).map((feature, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-1.5 text-[11px] font-sans text-typography-secondary"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1.5 shrink-0" />
                <span className="line-clamp-1">{feature}</span>
              </div>
            ))}
          </div>

          {/* Achievement Rationale Note */}
          <div className="bg-background-navy/40 px-3 py-2 rounded-lg border border-white/5 font-mono text-[11px] text-typography-muted">
            <span className="text-white font-medium">Highlight: </span>
            <span>{hackathon.achievementNote}</span>
          </div>
        </div>
      </div>

      {/* Footer Interactive Actions */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onOpenProject(hackathon)}
          className="flex-1 min-w-[160px] py-2 px-3 rounded-xl bg-white/5 hover:bg-accent-cyan/15 border border-white/10 hover:border-accent-cyan/40 text-typography-secondary hover:text-white font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
        >
          <span>Inspect Project Architecture</span>
          <ChevronRight className="w-3.5 h-3.5 text-accent-cyan" />
        </button>

        <a
          href={hackathon.project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[160px] py-2 px-3 rounded-xl bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-[0_0_12px_rgba(66,217,245,0.2)] hover:shadow-[0_0_20px_rgba(66,217,245,0.4)]"
        >
          <span>Launch {hackathon.project.name}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}
