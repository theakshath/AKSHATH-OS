"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { UnifiedCollaborationFrame } from "@/components/collaboration/UnifiedCollaborationFrame";

export function CollaborationSection() {
  return (
    <section id="collaboration" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[400px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/35 text-accent-cyan font-mono text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>DISPATCH PROTOCOL {"//"} 07</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          COLLABORATION <span className="text-accent-cyan">HUB</span>
        </h2>

        <p className="font-mono text-xs sm:text-sm text-typography-secondary max-w-2xl mx-auto leading-relaxed">
          Explore collaboration pathways in a single unified command frame. Select what you want to collaborate on below to configure the mission blueprint and transmit your proposal.
        </p>
      </div>

      {/* Unified Single Frame Collaboration Console */}
      <div className="relative z-10">
        <UnifiedCollaborationFrame />
      </div>
    </section>
  );
}
