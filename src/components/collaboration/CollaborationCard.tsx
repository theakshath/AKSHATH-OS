"use client";

import React from "react";
import {
  Rocket,
  Users,
  Trophy,
  GitPullRequest,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { CollaborationCategory } from "@/types/collaboration";

const ICON_MAP: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
  GitPullRequest: <GitPullRequest className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
};

interface CollaborationCardProps {
  category: CollaborationCategory;
  onSelect: (category: CollaborationCategory) => void;
}

export function CollaborationCard({ category, onSelect }: CollaborationCardProps) {
  const isRed = category.accent === "red";

  return (
    <div
      onClick={() => onSelect(category)}
      className={`group relative flex flex-col justify-between p-6 rounded-2xl bg-background-navy/40 hover:bg-background-navy/70 border ${
        isRed
          ? "border-accent-red/25 hover:border-accent-red/60 hover:shadow-[0_0_25px_rgba(255,48,59,0.15)]"
          : "border-accent-cyan/25 hover:border-accent-cyan/60 hover:shadow-[0_0_25px_rgba(66,217,245,0.15)]"
      } backdrop-blur-xl transition-all duration-300 cursor-pointer overflow-hidden`}
    >
      {/* Corner Tech Brackets */}
      <div
        className={`absolute top-0 right-0 w-8 h-8 pointer-events-none border-t-2 border-r-2 ${
          isRed ? "border-accent-red/40" : "border-accent-cyan/40"
        } rounded-tr-2xl group-hover:scale-110 transition-transform`}
      />

      <div className="space-y-4">
        {/* Top Header: Number, Icon & Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isRed
                  ? "bg-accent-red/15 text-accent-red border border-accent-red/40"
                  : "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40"
              } shadow-sm group-hover:scale-105 transition-transform`}
            >
              {ICON_MAP[category.iconName] || <Rocket className="w-5 h-5" />}
            </div>
            <div>
              <span className="font-mono text-xs text-typography-muted">
                CATEGORY {"//"} {category.number}
              </span>
              <h3 className="font-display font-bold text-white text-lg group-hover:text-accent-cyan transition-colors">
                {category.title}
              </h3>
            </div>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider ${
              isRed
                ? "bg-accent-red/15 text-accent-red border border-accent-red/30"
                : "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30"
            }`}
          >
            {category.badge}
          </span>
        </div>

        {/* Tagline & Description */}
        <p className="font-mono text-xs text-accent-cyan font-medium leading-relaxed">
          {category.tagline}
        </p>
        <p className="text-xs text-typography-secondary leading-relaxed line-clamp-3">
          {category.description}
        </p>

        {/* Suggested Timeline & Popular Skills */}
        <div className="space-y-2 pt-3 border-t border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-typography-muted">
            <Clock className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Timeline: <strong className="text-white font-normal">{category.suggestedTimeline}</strong></span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {category.popularSkills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-background-midnight/80 text-typography-secondary border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA Action Button */}
      <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-xs font-mono font-semibold text-white group-hover:text-accent-cyan transition-colors flex items-center gap-1.5">
          <span>Submit Proposal</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
        <span className="w-2 h-2 rounded-full bg-accent-cyan/60 group-hover:bg-accent-cyan animate-pulse" />
      </div>
    </div>
  );
}
