"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Award,
  Calendar,
  Building,
  Trophy,
  Medal,
  ShieldCheck,
  Flame,
  Zap,
  Cpu,
  Target,
  Star,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { AchievementBadgeItem } from "@/data/certifications";
import { HoloButton } from "@/components/ui/HoloButton";

interface BadgeModalProps {
  badge: AchievementBadgeItem | null;
  onClose: () => void;
}

export function BadgeModal({ badge, onClose }: BadgeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!badge) return null;

  const renderIcon = () => {
    const props = { className: "w-12 h-12" };
    switch (badge.iconName) {
      case "Trophy":
        return <Trophy {...props} />;
      case "Award":
        return <Award {...props} />;
      case "Medal":
        return <Medal {...props} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} />;
      case "Flame":
        return <Flame {...props} />;
      case "Zap":
        return <Zap {...props} />;
      case "Cpu":
        return <Cpu {...props} />;
      case "Target":
        return <Target {...props} />;
      case "Star":
        return <Star {...props} />;
      default:
        return <Award {...props} />;
    }
  };

  const getTierColor = () => {
    switch (badge.tier) {
      case "gold":
        return {
          text: "text-amber-400",
          border: "border-amber-400/50",
          bg: "bg-amber-400/10",
          glow: "rgba(245,158,11,0.35)",
        };
      case "red":
        return {
          text: "text-[#FF303B]",
          border: "border-[#FF303B]/50",
          bg: "bg-[#FF303B]/10",
          glow: "rgba(255,48,59,0.35)",
        };
      case "emerald":
        return {
          text: "text-emerald-400",
          border: "border-emerald-400/50",
          bg: "bg-emerald-400/10",
          glow: "rgba(0,255,136,0.35)",
        };
      case "platinum":
        return {
          text: "text-[#42D9F5]",
          border: "border-[#42D9F5]/60",
          bg: "bg-[#42D9F5]/15",
          glow: "rgba(66,217,245,0.4)",
        };
      default:
        return {
          text: "text-accent-cyan",
          border: "border-accent-cyan/50",
          bg: "bg-accent-cyan/10",
          glow: "rgba(0,255,136,0.35)",
        };
    }
  };

  const tierTheme = getTierColor();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background-midnight/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg rounded-2xl bg-[#030708] border border-accent-cyan/40 shadow-[0_0_50px_rgba(0,0,0,0.9),0_0_30px_rgba(0,255,136,0.2)] overflow-hidden z-10"
        >
          {/* Corner Cyber Brackets */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-cyan pointer-events-none" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-cyan pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-cyan pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-cyan pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-background-midnight/95 border-b border-accent-cyan/20 font-mono">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-cyan" />
              <span className="text-xs font-bold text-accent-cyan uppercase tracking-wider">
                ACHIEVEMENT BADGE VAULT
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-typography-muted hover:text-accent-red hover:bg-accent-red/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-6 text-center">
            {/* Holographic Glowing Emblem */}
            <div className="relative mx-auto w-28 h-28 rounded-2xl flex items-center justify-center bg-black/60 border-2 border-accent-cyan/40 shadow-[0_0_35px_rgba(0,255,136,0.3)] overflow-hidden">
              {badge.image ? (
                <div className="relative w-full h-full p-2">
                  <Image
                    src={badge.image}
                    alt={badge.title}
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div
                  className={`w-20 h-20 rounded-xl flex items-center justify-center ${tierTheme.bg} border ${tierTheme.border} ${tierTheme.text}`}
                >
                  {renderIcon()}
                </div>
              )}
            </div>

            {/* Title & Issuer */}
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${tierTheme.border} ${tierTheme.text} ${tierTheme.bg}`}
                >
                  {badge.tier} TIER
                </span>
                {badge.metrics && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-white bg-white/10 border border-white/20">
                    {badge.metrics}
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl font-black text-white tracking-wide">
                {badge.title}
              </h3>
              <p className="font-mono text-xs text-accent-cyan flex items-center justify-center gap-1.5">
                <Building className="w-3.5 h-3.5" />
                <span>{badge.issuer}</span>
              </p>
            </div>

            {/* Description */}
            <div className="bg-background-midnight/90 p-4 rounded-xl border border-white/10 text-left">
              <span className="font-mono text-[11px] text-typography-muted uppercase tracking-wider block mb-1">
                {"//"} Achievement Rationale & Scope
              </span>
              <p className="font-sans text-xs sm:text-sm text-typography-secondary leading-relaxed">
                {badge.description}
              </p>
            </div>

            {/* Milestone Highlights */}
            {badge.highlights && badge.highlights.length > 0 && (
              <div className="space-y-2 text-left">
                <span className="font-mono text-xs text-white font-semibold">
                  Recognized Competencies:
                </span>
                <div className="flex flex-wrap gap-2">
                  {badge.highlights.map((h, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-typography-secondary"
                    >
                      <CheckCircle2 className="w-3 h-3 text-accent-cyan" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Metadata Bar */}
            <div className="flex items-center justify-between bg-background-navy/40 p-3 rounded-xl border border-white/5 font-mono text-xs text-typography-muted">
              <span>Date Earned:</span>
              <span className="text-white font-medium">{badge.dateEarned}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 bg-background-midnight/95 border-t border-accent-cyan/20 flex items-center justify-between">
            <span className="font-mono text-[11px] text-typography-muted">
              STATUS: <span className="text-accent-cyan font-bold">VERIFIED</span>
            </span>

            <div className="flex items-center gap-3">
              {badge.verificationUrl && (
                <a
                  href={badge.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <HoloButton
                    variant="primary"
                    size="sm"
                    glow
                    icon={<ExternalLink className="w-3.5 h-3.5" />}
                  >
                    Verify Badge
                  </HoloButton>
                </a>
              )}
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
