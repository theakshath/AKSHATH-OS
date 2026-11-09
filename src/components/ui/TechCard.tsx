"use client";

import React from "react";
import { GlassPanel } from "./GlassPanel";
import { MonoLabel } from "./Typography";
import { cn } from "@/lib/utils";

export interface TechCardProps {
  name: string;
  category: string;
  level: "FOUNDATIONAL" | "SPECIALIZED" | "ADVANCED" | "CORE";
  proficiency: number; // 0 to 100
  icon: React.ReactNode;
  version?: string;
  className?: string;
}

export function TechCard({
  name,
  category,
  level,
  proficiency,
  icon,
  version,
  className,
}: TechCardProps) {
  return (
    <GlassPanel
      variant="default"
      interactive
      corners
      className={cn("p-5 flex flex-col justify-between group h-full", className)}
    >
      <div className="space-y-4">
        {/* Top Header: Icon & Category */}
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-lg bg-background-navy/70 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/60 group-hover:shadow-holo-cyan transition-all">
            {icon}
          </div>
          <div className="text-right">
            <MonoLabel variant="muted" size="xs" className="block">
              {category}
            </MonoLabel>
            {version && (
              <span className="font-mono text-[10px] text-typography-secondary">
                v{version}
              </span>
            )}
          </div>
        </div>

        {/* Tech Name & Level */}
        <div>
          <h4 className="font-display font-semibold text-white text-base group-hover:text-accent-cyan transition-colors">
            {name}
          </h4>
          <span className="font-mono text-[11px] text-typography-muted uppercase tracking-wider">
            LEVEL: {level}
          </span>
        </div>
      </div>

      {/* Holographic Proficiency Bar */}
      <div className="space-y-1.5 pt-4 border-t border-accent-cyan/10">
        <div className="flex justify-between items-center text-[10px] font-mono">
          <span className="text-typography-muted">TELEMETRY_SYNC</span>
          <span className="text-accent-cyan font-bold">{proficiency}%</span>
        </div>
        <div className="w-full bg-background-midnight rounded-full h-1.5 overflow-hidden border border-white/5">
          <div
            className="bg-accent-cyan h-full rounded-full transition-all duration-700 ease-out shadow-holo-cyan group-hover:bg-[#6be4fc]"
            style={{ width: `${proficiency}%` }}
          />
        </div>
      </div>
    </GlassPanel>
  );
}

