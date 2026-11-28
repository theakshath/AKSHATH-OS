"use client";

import React from "react";
import { Sparkles, Activity, Layers, Code2, ArrowUpRight, ShieldAlert } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { HoloButton } from "@/components/ui/HoloButton";
import { Badge } from "@/components/ui/Badge";

export function HeroPreview() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent-cyan/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-accent-red/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2">
              <Badge variant="cyan" pulse>
                Phase 1 // Foundation Online
              </Badge>
              <Badge variant="neutral">
                Next.js 15 + R3F + Tailwind
              </Badge>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Holographic Digital{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-cyan drop-shadow-[0_0_15px_rgba(66,217,245,0.4)]">
                  Workspace
                </span>
              </h1>
              <p className="font-sans text-lg sm:text-xl text-typography-secondary max-w-2xl font-normal leading-relaxed">
                Full-Stack Developer &amp; AI Application Developer engineering intelligent, scalable digital experiences — from frontend interfaces to backend systems.
                cinematic web experiences, and futuristic digital systems.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="/design-system">
                <HoloButton variant="primary" size="lg" glow icon={<Sparkles className="w-4 h-4" />}>
                  Explore Design System
                </HoloButton>
              </a>
              <HoloButton variant="outline" size="lg" icon={<Code2 className="w-4 h-4" />}>
                System Architecture
              </HoloButton>
              <HoloButton variant="secondary" size="lg" glow icon={<ShieldAlert className="w-4 h-4" />}>
                Telemetry Alert
              </HoloButton>
            </div>

            {/* Micro specs / telemetry banner */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-accent-cyan/10">
              <div>
                <span className="block font-mono text-xs text-typography-muted uppercase">Framework</span>
                <span className="font-display font-semibold text-white text-base">Next.js 15.2</span>
              </div>
              <div>
                <span className="block font-mono text-xs text-typography-muted uppercase">Engine</span>
                <span className="font-display font-semibold text-accent-cyan text-base">R3F / Three.js</span>
              </div>
              <div>
                <span className="block font-mono text-xs text-typography-muted uppercase">Design Tokens</span>
                <span className="font-display font-semibold text-white text-base">Strict Palette</span>
              </div>
            </div>
          </div>

          {/* Right Holographic Telemetry HUD Panel */}
          <div className="lg:col-span-5">
            <GlassPanel variant="default" interactive className="p-6 space-y-6">
              {/* HUD Header */}
              <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5]" />
                  <span className="font-mono text-xs text-white uppercase tracking-wider font-semibold">
                    SYS.MONITOR // LIVE_FEED
                  </span>
                </div>
                <Badge variant="cyan">FPS: 60</Badge>
              </div>

              {/* Status metrics */}
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-background-navy/50 border border-accent-cyan/15 space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-typography-secondary">CORE_RENDER_PIPELINE</span>
                    <span className="text-accent-cyan font-bold">NOMINAL</span>
                  </div>
                  <div className="w-full bg-background-midnight rounded-full h-1.5 overflow-hidden">
                    <div className="bg-accent-cyan h-full rounded-full w-4/5 shadow-holo-cyan" />
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-background-navy/50 border border-accent-red/20 space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-typography-secondary">CRITICAL_EVENT_CHANNEL</span>
                    <span className="text-accent-red font-bold">READY</span>
                  </div>
                  <div className="w-full bg-background-midnight rounded-full h-1.5 overflow-hidden">
                    <div className="bg-accent-red h-full rounded-full w-1/3 shadow-holo-red" />
                  </div>
                </div>
              </div>

              {/* Holographic Diagnostic Specs */}
              <div className="rounded-lg bg-background-midnight/90 border border-white/5 p-4 font-mono text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-typography-muted">Color Palette:</span>
                  <span className="text-white">Black, Cyan, Red, Navy, Silver</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Fonts Configured:</span>
                  <span className="text-accent-cyan">Space Grotesk, Inter, JetBrains</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-typography-muted">Purple/Violet Guard:</span>
                  <span className="text-emerald-400 font-semibold">ENFORCED (0%)</span>
                </div>
              </div>

              {/* Interactive Footer Action */}
              <div className="flex items-center justify-between pt-2">
                <span className="font-mono text-[11px] text-typography-muted">
                  PHASE 1 VERIFICATION READY
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-accent-cyan font-medium">
                  CONNECTED <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}

