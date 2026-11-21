"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  Medal,
  ShieldCheck,
  Flame,
  Zap,
  Cpu,
  Target,
  Star,
  ExternalLink,
  ChevronRight,
  Calendar,
  Building,
} from "lucide-react";
import { AchievementBadgeItem } from "@/data/certifications";

interface BadgeCardProps {
  badge: AchievementBadgeItem;
  onSelect: (badge: AchievementBadgeItem) => void;
}

export function BadgeCard({ badge, onSelect }: BadgeCardProps) {
  // Select icon
  const renderIcon = () => {
    const props = { className: "w-6 h-6" };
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

  // Color scheme per tier
  const getTierStyles = () => {
    switch (badge.tier) {
      case "gold":
        return {
          border: "border-amber-400/40 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.3)]",
          glow: "bg-amber-400/10 text-amber-400 border-amber-400/50",
          tag: "bg-amber-400/15 text-amber-400 border-amber-400/40",
        };
      case "red":
        return {
          border: "border-[#FF303B]/40 hover:border-[#FF303B] hover:shadow-[0_0_25px_rgba(255,48,59,0.3)]",
          glow: "bg-[#FF303B]/10 text-[#FF303B] border-[#FF303B]/50",
          tag: "bg-[#FF303B]/15 text-[#FF303B] border-[#FF303B]/40",
        };
      case "emerald":
        return {
          border: "border-emerald-400/40 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(0,255,136,0.3)]",
          glow: "bg-emerald-400/10 text-emerald-400 border-emerald-400/50",
          tag: "bg-emerald-400/15 text-emerald-400 border-emerald-400/40",
        };
      case "platinum":
        return {
          border: "border-[#42D9F5]/50 hover:border-[#42D9F5] hover:shadow-[0_0_25px_rgba(66,217,245,0.4)]",
          glow: "bg-[#42D9F5]/15 text-[#42D9F5] border-[#42D9F5]/60",
          tag: "bg-[#42D9F5]/20 text-[#42D9F5] border-[#42D9F5]/50",
        };
      default:
        return {
          border: "border-accent-cyan/35 hover:border-accent-cyan hover:shadow-holo-cyan",
          glow: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/40",
          tag: "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30",
        };
    }
  };

  const tierStyles = getTierStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect(badge)}
      className={`group relative flex flex-col justify-between rounded-2xl bg-[#030708]/90 border ${tierStyles.border} backdrop-blur-xl p-5 cursor-pointer transition-all duration-300 overflow-hidden`}
    >
      {/* Background Subtle Gradient Aura */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent-cyan/5 via-transparent to-transparent pointer-events-none" />

      {/* Top Header: Badge Icon, Tier Pill, and Metrics */}
      <div className="flex items-start justify-between gap-3 mb-4">
        {/* Hexagonal-Styled Icon Anchor */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center border ${tierStyles.glow} shadow-sm group-hover:scale-110 transition-transform duration-300 relative overflow-hidden bg-black/40`}
        >
          {badge.image ? (
            <div className="relative w-full h-full p-1">
              <Image
                src={badge.image}
                alt={badge.title}
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
          ) : (
            renderIcon()
          )}
        </div>

        {/* Tier & Metrics Badge */}
        <div className="flex flex-col items-end gap-1">
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${tierStyles.tag}`}
          >
            {badge.tier}
          </span>
          {badge.metrics && (
            <span className="text-[10px] font-mono text-white/80 bg-white/5 px-2 py-0.5 rounded border border-white/10">
              {badge.metrics}
            </span>
          )}
        </div>
      </div>

      {/* Main Info */}
      <div className="space-y-2 mb-4">
        <h4 className="font-display text-base font-bold text-white group-hover:text-accent-cyan transition-colors leading-snug">
          {badge.title}
        </h4>
        <div className="flex items-center gap-1.5 text-xs font-mono text-typography-muted">
          <Building className="w-3 h-3 text-accent-cyan" />
          <span>{badge.issuer}</span>
        </div>
        <p className="font-sans text-xs text-typography-secondary leading-relaxed line-clamp-2">
          {badge.description}
        </p>
      </div>

      {/* Footer Info & View Details Button */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs text-typography-muted">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3 text-accent-cyan" />
          <span>{badge.dateEarned}</span>
        </div>

        <div className="flex items-center gap-1 text-accent-cyan group-hover:translate-x-1 transition-transform font-semibold text-[11px]">
          <span>View Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.div>
  );
}

