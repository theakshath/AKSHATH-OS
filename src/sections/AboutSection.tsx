"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Download,
  Terminal,
  Zap,
  ShieldCheck,
  Boxes,
  Users,
  Trophy,
  Rocket,
  Code2,
  Coffee,
  ArrowRight,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ScanFace,
  Layers,
  Palette,
  Cpu,
  Target,
} from "lucide-react";
import {
  GlassPanel,
  HoloButton,
  Badge,
  HoloHeading,
  BodyText,
  MonoLabel,
  AmbientGlow,
  CornerBrackets,
} from "@/components/ui";
import { useRecruiter } from "@/context/RecruiterContext";

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<"code" | "bio">("code");
  const { openRecruiter } = useRecruiter();

  return (
    <section id="about" className="relative py-20 sm:py-28 overflow-hidden bg-background-midnight">
      {/* Matrix Cyber Ambient Glows */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-10 left-1/4 pointer-events-none opacity-40"
      />
      <AmbientGlow
        color="cyan"
        size="md"
        intensity="subtle"
        className="bottom-1/4 right-10 pointer-events-none opacity-30"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Top Eyebrow & Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent-cyan/15 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#00FF88] animate-pulse" />
            <span className="text-accent-cyan font-bold">{"// 02. IDENTITY & PHILOSOPHY"}</span>
          </div>
          <div className="flex items-center gap-3 text-typography-muted">
            <span className="text-white font-medium">LOCATION:</span>
            <span className="text-accent-cyan font-semibold">Davangere, Karnataka, India</span>
            <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-mono text-[10px]">
              ● online
            </span>
          </div>
        </div>

        {/* Master Row: Heroic Statement + Workstation + Code & Stats Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* ========================================================
              LEFT COLUMN (7 cols): Heroic Statement, Pillars, Bash Terminal
             ======================================================== */}
          <div className="lg:col-span-7 space-y-8">
            {/* Heroic Title Block (Directly inspired by reference) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-none">
                  I BUILD
                </h2>
                <div className="px-3 py-1 rounded-lg bg-accent-cyan/10 border border-accent-cyan/40 shadow-[0_0_15px_rgba(0,255,136,0.3)] text-accent-cyan font-mono font-bold text-lg sm:text-xl">
                  &lt;/&gt;
                </div>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-[#55ffad] to-accent-cyan drop-shadow-[0_0_35px_rgba(0,255,136,0.45)] uppercase leading-none">
                DIGITAL EXPERIENCES
              </h2>

              <div className="pt-2">
                <p className="font-mono text-xs sm:text-sm tracking-widest text-typography-primary font-bold">
                  CLEAN CODE. MODERN DESIGN.{" "}
                  <span className="text-accent-cyan drop-shadow-[0_0_10px_rgba(0,255,136,0.5)]">
                    REAL RESULTS.
                  </span>
                </p>
                <p className="font-sans text-sm sm:text-base text-typography-secondary mt-2 max-w-xl leading-relaxed">
                  Creative Frontend Developer crafting fast, scalable, and visually extraordinary web
                  applications that drive measurable impact. Bridging the gap between engineering rigor
                  and cinematic 3D interaction.
                </p>
              </div>
            </motion.div>

            {/* 4 Feature Pillars (Exact match to reference style & iconography) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {[
                {
                  icon: <Zap className="w-4 h-4 text-accent-cyan" />,
                  title: "FAST & SCALABLE",
                  desc: "Performance-focused solutions built for 60fps WebGL and instant load times.",
                },
                {
                  icon: <ShieldCheck className="w-4 h-4 text-accent-cyan" />,
                  title: "CLEAN & SECURE",
                  desc: "Type-safe TypeScript, atomic component systems, and security by design.",
                },
                {
                  icon: <Boxes className="w-4 h-4 text-accent-cyan" />,
                  title: "MODERN STACK",
                  desc: "Harnessing Next.js 15, React 19, Three.js, GSAP, and Tailwind CSS.",
                },
                {
                  icon: <Users className="w-4 h-4 text-accent-cyan" />,
                  title: "CLIENT FOCUSED",
                  desc: "Your goals are my priority. Translating complex vision into memorable products.",
                },
              ].map((pillar, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-background-navy/50 border border-accent-cyan/20 hover:border-accent-cyan/50 hover:shadow-holo-card transition-all duration-300 flex items-start gap-3 group"
                >
                  <div className="p-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(0,255,136,0.3)] transition-all flex-shrink-0">
                    {pillar.icon}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-mono text-xs font-bold text-white tracking-wide">
                      {pillar.title}
                    </h4>
                    <p className="font-sans text-[11px] text-typography-secondary leading-snug">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Interactive Terminal Window (`portfolio - bash` from reference) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="rounded-xl bg-background-midnight/90 border border-accent-cyan/30 shadow-holo-card overflow-hidden">
                {/* Terminal Titlebar with macOS Window Dots */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-background-navy/70 border-b border-accent-cyan/15 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] inline-block" />
                    </div>
                    <span className="text-typography-muted text-[11px] ml-2">
                      {"~/portfolio - bash"}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-semibold">
                    ✦ Premium UI Portfolio
                  </span>
                </div>

                {/* Terminal Body */}
                <div className="p-5 font-mono text-xs space-y-3 bg-[#030708]/95 text-typography-secondary">
                  <div className="space-y-1">
                    <div className="text-typography-muted flex items-center gap-2">
                      <span className="text-accent-cyan font-bold">$</span>
                      <span className="text-white">whoami</span>
                    </div>
                    <p className="text-accent-cyan pl-4 font-semibold">
                      Akshath CH // Creative Frontend Developer
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-typography-muted flex items-center gap-2">
                      <span className="text-accent-cyan font-bold">$</span>
                      <span className="text-white">cat role.txt</span>
                    </div>
                    <p className="text-typography-primary pl-4">
                      Senior Creative Frontend &amp; Interactive 3D Web Engineer
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-typography-muted flex items-center gap-2">
                      <span className="text-accent-cyan font-bold">$</span>
                      <span className="text-white">echo $PASSION</span>
                    </div>
                    <p className="text-emerald-400 pl-4">
                      &quot;Transforming visionary ideas into fast, beautiful, and meaningful digital experiences.&quot;
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-typography-muted flex items-center gap-2">
                      <span className="text-accent-cyan font-bold">$</span>
                      <span className="text-white">cat location.txt</span>
                    </div>
                    <p className="text-white pl-4">
                      Davangere, Karnataka, India // Ready for Global Remote &amp; On-Site
                    </p>
                  </div>
                </div>

                {/* Terminal Actions Footer */}
                <div className="px-5 py-3 bg-background-navy/40 border-t border-accent-cyan/15 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-typography-muted text-[11px]">
                    STATUS: <span className="text-accent-cyan font-bold">READY TO DEPLOY</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => openRecruiter("resume")}>
                      <HoloButton
                        variant="primary"
                        size="sm"
                        glow
                        icon={<Download className="w-3.5 h-3.5" />}
                      >
                        Download Resume
                      </HoloButton>
                    </button>
                    <a href="#contact">
                      <HoloButton
                        variant="outline"
                        size="sm"
                        icon={<Terminal className="w-3.5 h-3.5" />}
                      >
                        Contact Me
                      </HoloButton>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ========================================================
              RIGHT COLUMN (5 cols): Code Function Card, 4 Metric Stats,
              Standing Photo ID Card, and "LET'S BUILD TOGETHER" Box
             ======================================================== */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. About() Code Window (Exact texture from reference) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="rounded-xl bg-background-midnight/90 border border-accent-cyan/35 shadow-holo-card overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-background-navy/70 border-b border-accent-cyan/15 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold tracking-wide">About()</span>
                  </div>
                  <span className="text-[10px] text-accent-cyan px-2 py-0.5 rounded bg-accent-cyan/10 border border-accent-cyan/30">
                    @about.me
                  </span>
                </div>

                {/* Syntax-Highlighted Code Block */}
                <div className="p-4 font-mono text-xs leading-relaxed space-y-1.5 bg-[#030708]/95 overflow-x-auto">
                  <div className="text-typography-muted">
                    <span className="text-[#F43F5E]">const</span>{" "}
                    <span className="text-accent-cyan">developer</span> = &#123;
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">name:</span>{" "}
                    <span className="text-emerald-400">&quot;Akshath CH&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">title:</span>{" "}
                    <span className="text-emerald-400">&quot;Creative Frontend Developer&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">stack:</span> [
                    <span className="text-accent-cyan">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-accent-cyan">&quot;React&quot;</span>,{" "}
                    <span className="text-accent-cyan">&quot;Three.js&quot;</span>,{" "}
                    <span className="text-accent-cyan">&quot;TypeScript&quot;</span>],
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">experience:</span>{" "}
                    <span className="text-emerald-400">&quot;Level 4 // Production Ready&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">location:</span>{" "}
                    <span className="text-emerald-400">&quot;Davangere, Karnataka, India&quot;</span>,
                  </div>

                  <div className="pl-4">
                    <span className="text-typography-secondary">passion:</span>{" "}
                    <span className="text-emerald-400">
                      &quot;Building scalable, cinematic web apps&quot;
                    </span>
                  </div>

                  <div className="text-typography-muted">&#125;;</div>
                </div>

                {/* 4 Stats Metric Counters (2x2 Grid from Reference) */}
                <div className="grid grid-cols-2 gap-2 p-3.5 bg-background-navy/50 border-t border-accent-cyan/15 font-mono">
                  <div className="p-2.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/20 flex items-center gap-2.5">
                    <Trophy className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    <div>
                      <span className="text-sm font-bold text-white block">4+</span>
                      <span className="text-[10px] text-typography-muted block">
                        Major Projects Built
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/20 flex items-center gap-2.5">
                    <Rocket className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    <div>
                      <span className="text-sm font-bold text-white block">Level 4</span>
                      <span className="text-[10px] text-typography-muted block">
                        Developer Clearance
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/20 flex items-center gap-2.5">
                    <Code2 className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    <div>
                      <span className="text-sm font-bold text-white block">1000+</span>
                      <span className="text-[10px] text-typography-muted block">
                        Commits Contributed
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/20 flex items-center gap-2.5">
                    <Coffee className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    <div>
                      <span className="text-sm font-bold text-white block">99%</span>
                      <span className="text-[10px] text-typography-muted block">
                        Pixel Precision / 60 FPS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Cybernetic Standing Photo ID Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassPanel variant="glow" corners className="p-4 sm:p-5 relative overflow-hidden">
                {/* Holographic Laser Scanner Sweep */}
                <motion.div
                  animate={{ y: [0, 220, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_12px_#00FF88] pointer-events-none z-20"
                />

                <div className="flex items-center gap-4">
                  {/* Standing Photo Container with Clean White Background & Zoomed Half Fit */}
                  <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-xl bg-white border-2 border-accent-cyan/50 shadow-[0_0_18px_rgba(0,255,136,0.3)] overflow-hidden flex-shrink-0 group">
                    <Image
                      src="/profile_standing_white.jpg"
                      alt="Akshath CH - Creative Frontend Developer"
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent pointer-events-none" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#00FF88] pointer-events-none" />
                  </div>

                  {/* ID Details */}
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex items-center gap-1.5">
                      <ScanFace className="w-3.5 h-3.5 text-accent-cyan" />
                      <span className="text-white font-bold text-sm tracking-wide">
                        AKSHATH CH
                      </span>
                    </div>
                    <span className="text-[11px] text-accent-cyan block font-semibold">
                      CREATIVE FRONTEND DEV
                    </span>
                    <span className="text-[10px] text-typography-muted block">
                      ID: DEV-2026-CH // LEVEL 4
                    </span>
                    <div className="pt-1 text-[10px] text-typography-secondary space-y-0.5">
                      <div>
                        <span className="text-typography-muted">LOC: </span>
                        <span>Davangere, Karnataka, India</span>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>VERIFIED PRODUCTION CLEARANCE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>

            {/* 3. Glowing Callout Card: "LET'S BUILD TOGETHER ->" (From Reference) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="#contact" className="block group">
                <div className="p-4 sm:p-5 rounded-xl bg-background-navy/60 border-2 border-accent-cyan/40 hover:border-accent-cyan hover:shadow-holo-cyan transition-all duration-300 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-accent-cyan tracking-widest block uppercase font-bold">
                      HAVE A VISION?
                    </span>
                    <span className="font-display font-black text-lg sm:text-xl text-white tracking-wide group-hover:text-accent-cyan transition-colors">
                      LET&apos;S BUILD TOGETHER
                    </span>
                  </div>
                  <div className="p-2.5 rounded-full bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-background-midnight group-hover:translate-x-1 group-hover:shadow-[0_0_15px_#00FF88] transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
