"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { ConnectionCenter } from "@/components/connection/ConnectionCenter";
import { CONNECTION_CONFIG } from "@/data/connection";

export function ConnectionCenterSection() {
  return (
    <section
      id="contact"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 scroll-mt-20 overflow-hidden"
    >
      {/* Preserve #collaboration anchor for existing navigation links */}
      <div id="collaboration" className="scroll-mt-20" />

      {/* Restrained Animated Background Details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[360px] bg-accent-cyan/5 rounded-full blur-[130px] animate-pulse motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-10 w-44 h-44 bg-[#FF303B]/5 rounded-full blur-[90px]"
      />

      {/* Introductory Heading & Professional Intro */}
      <div className="text-center space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/35 text-accent-cyan font-mono text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>UNIFIED INTERFACE {"//"} 07</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          AKSHATH.OS — <span className="text-accent-cyan">CONNECTION CENTER</span>
        </h2>

        <p className="font-mono text-xs sm:text-sm text-[#C5D0DA] max-w-2xl mx-auto leading-relaxed">
          {CONNECTION_CONFIG.centerSubtitle}
        </p>
      </div>

      {/* Unified Command Center */}
      <div className="relative z-10">
        <ConnectionCenter />
      </div>
    </section>
  );
}
