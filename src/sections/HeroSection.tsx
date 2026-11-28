"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Download, ChevronDown } from "lucide-react";
import { HoloButton, Badge, AmbientGlow } from "@/components/ui";
import { CanvasContainer } from "@/components/canvas/CanvasContainer";
import { useRecruiter } from "@/context/RecruiterContext";

export function HeroSection() {
  const { openRecruiter } = useRecruiter();
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16">
      {/* Background Ambience: Deep Black + Navy with subtle Cyan and Red accents */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
      <AmbientGlow
        color="red"
        size="sm"
        intensity="subtle"
        className="top-1/3 right-8 pointer-events-none"
      />
      <AmbientGlow
        color="cyan"
        size="md"
        intensity="subtle"
        className="bottom-12 left-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Hero Typography & CTAs (Staggered Entrance Animation) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 z-10"
          >
            {/* System Status Eyebrow */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan" pulse>
                SYSTEM ONLINE // 2026
              </Badge>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-background-navy/60 border border-white/10 text-xs font-mono text-typography-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                <span>Next.js 15 • Python • FastAPI • LangGraph</span>
              </div>
            </div>

            {/* Main Heading & Title */}
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                AKSHATH <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-cyan drop-shadow-[0_0_25px_rgba(0,255,136,0.5)]">CH</span>
              </h1>
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-8 sm:w-12 bg-accent-cyan shadow-holo-cyan" />
                <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-accent-cyan tracking-wide">
                  FULL-STACK DEVELOPER
                </h2>
              </div>
              <p className="font-mono text-xs sm:text-sm text-typography-secondary tracking-wide">
                Full-Stack Developer | AI Application Developer | Problem Solver
              </p>
            </div>

            {/* Description */}
            <p className="font-sans text-base sm:text-lg lg:text-xl text-typography-secondary max-w-xl font-normal leading-relaxed">
              &ldquo;Building intelligent, scalable and engaging digital experiences — from frontend interfaces to backend systems.&rdquo;
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#projects">
                <HoloButton
                  variant="primary"
                  size="lg"
                  magnetic
                  glow
                  icon={<Sparkles className="w-4 h-4" />}
                >
                  Explore My Projects
                </HoloButton>
              </a>

              <HoloButton
                onClick={() => openRecruiter("resume")}
                variant="outline"
                size="lg"
                magnetic
                icon={<Download className="w-4 h-4" />}
              >
                Download Resume
              </HoloButton>
            </div>

            {/* Live Holographic Workspace Telemetry Specs */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-accent-cyan/15 max-w-lg">
              <div className="space-y-0.5">
                <span className="block font-mono text-[10px] text-typography-muted uppercase tracking-wider">
                  DISCIPLINE
                </span>
                <span className="font-display font-semibold text-white text-sm">
                  Interactive 3D UI
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="block font-mono text-[10px] text-typography-muted uppercase tracking-wider">
                  CORE ENGINE
                </span>
                <span className="font-display font-semibold text-accent-cyan text-sm">
                  R3F & Three.js
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="block font-mono text-[10px] text-typography-muted uppercase tracking-wider">
                  STATUS
                </span>
                <span className="font-display font-semibold text-emerald-400 text-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Central 3D Holographic Energy Core Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* 3D Interactive Canvas */}
            <div className="relative w-full aspect-square max-w-[480px]">
              <CanvasContainer />

              {/* Floating Holographic Info Chip (Top Right) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-2 right-2 sm:-right-4 z-20 pointer-events-none"
              >
                <div className="px-3 py-2 rounded-lg bg-background-midnight/90 border border-accent-cyan/30 backdrop-blur-md shadow-holo-card font-mono text-[11px] space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
                    <span className="text-white font-bold">HOLO_CORE // V3.1</span>
                  </div>
                  <div className="text-typography-muted text-[10px]">
                    ORBIT: <span className="text-accent-cyan">STABILIZED</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Telemetry HUD Widget (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-2 left-2 sm:-left-4 z-20 pointer-events-none"
              >
                <div className="px-3 py-2 rounded-lg bg-background-midnight/90 border border-accent-cyan/20 backdrop-blur-md shadow-holo-card font-mono text-[10px] space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-typography-secondary">RENDER_PIPELINE:</span>
                    <span className="text-accent-cyan">WEBGL_2.0</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-typography-secondary">FPS_SYNC:</span>
                    <span className="text-white">60.0 NOMINAL</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="flex flex-col items-center justify-center gap-2 pt-6 text-center select-none">
        <a
          href="#projects"
          className="flex flex-col items-center gap-1.5 text-xs font-mono text-typography-muted hover:text-accent-cyan transition-colors group"
        >
          <span className="uppercase tracking-widest text-[10px] group-hover:tracking-wider transition-all">
            Scroll to Explore
          </span>
          <ChevronDown className="w-4 h-4 text-accent-cyan animate-bounce" />
        </a>
      </div>
    </section>
  );
}

