"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  User,
  Download,
  Code2,
  Palette,
  Cpu,
  Target,
  Sparkles,
  ExternalLink,
  Terminal,
  ScanFace,
  CheckCircle2,
  Layers,
  Compass,
} from "lucide-react";
import {
  GlassPanel,
  HoloButton,
  Badge,
  HoloHeading,
  BodyText,
  MonoLabel,
  SectionHeading,
  AmbientGlow,
  CornerBrackets,
} from "@/components/ui";

interface InterestPillProps {
  label: string;
  category: "frontend" | "design" | "tech";
}

function InterestPill({ label, category }: InterestPillProps) {
  const colorMap = {
    frontend: "border-accent-cyan/30 text-white bg-accent-cyan/5",
    design: "border-typography-secondary/30 text-typography-secondary bg-background-navy/40",
    tech: "border-accent-cyan/40 text-accent-cyan bg-accent-cyan/10",
  };

  return (
    <span
      className={`px-3 py-1 rounded-md text-xs font-mono border transition-all duration-200 hover:border-accent-cyan/60 hover:text-white ${colorMap[category]}`}
    >
      {label}
    </span>
  );
}

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<"frontend" | "design" | "tech" | "goals">("frontend");

  return (
    <section id="about" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Ambient background lighting */}
      <AmbientGlow color="cyan" size="lg" intensity="subtle" className="top-1/3 left-10 pointer-events-none" />
      <AmbientGlow color="red" size="sm" intensity="subtle" className="bottom-10 right-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="02 // IDENTITY & PHILOSOPHY"
            title="Engineering The Next"
            highlight="Digital Dimension"
            description="A glimpse into my development craft, creative philosophy, and the technology that drives my work."
          />
        </motion.div>

        {/* Main Grid: Left Profile & Content, Right Holographic Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols): Introduction & Floating Interest Panels */}
          <div className="lg:col-span-7 space-y-8">
            {/* Personal Introduction Glass Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <GlassPanel variant="deep" corners className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5]" />
                    <MonoLabel variant="cyan" size="xs">
                      CREATIVE_MANIFESTO.TXT
                    </MonoLabel>
                  </div>
                  <Badge variant="cyan">DEV // CODENAME: AKSHATH</Badge>
                </div>

                <div className="space-y-4">
                  <HoloHeading as="h3" size="md" className="text-white">
                    Bridging Code, Spatial 3D, and Aesthetics
                  </HoloHeading>
                  <BodyText variant="primary" size="md">
                    I am a Creative Frontend Developer passionate about crafting highly responsive,
                    cinematic, and intuitive web experiences. My work focuses on pushing the
                    boundaries of what browsers can render by combining solid component architecture
                    with spatial 3D interactions.
                  </BodyText>
                  <BodyText variant="secondary" size="sm">
                    Rather than building generic website layouts, I approach every digital product as
                    an interactive system—carefully balancing high visual fidelity with smooth 60fps
                    performance, clean TypeScript code, and accessible design principles.
                  </BodyText>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-accent-cyan/10">
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    <HoloButton
                      variant="primary"
                      size="md"
                      glow
                      icon={<Download className="w-4 h-4" />}
                    >
                      Download Resume
                    </HoloButton>
                  </a>
                  <a href="#contact">
                    <HoloButton
                      variant="outline"
                      size="md"
                      icon={<Terminal className="w-4 h-4" />}
                    >
                      Contact Me
                    </HoloButton>
                  </a>
                </div>
              </GlassPanel>
            </motion.div>

            {/* Interactive Domain Navigation Tabs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <MonoLabel variant="muted" size="xs">
                  EXPLORE TECHNICAL PILLARS
                </MonoLabel>
                <span className="font-mono text-[11px] text-accent-cyan">
                  {activeTab.toUpperCase()}_FOCUS
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "frontend", label: "Frontend", icon: <Code2 className="w-3.5 h-3.5" /> },
                  { id: "design", label: "UI/UX Design", icon: <Palette className="w-3.5 h-3.5" /> },
                  { id: "tech", label: "3D & Tech", icon: <Cpu className="w-3.5 h-3.5" /> },
                  { id: "goals", label: "Career Goals", icon: <Target className="w-3.5 h-3.5" /> },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-mono text-xs transition-all duration-200 select-none ${
                        isActive
                          ? "bg-accent-cyan/15 border-accent-cyan text-white shadow-holo-cyan"
                          : "bg-background-midnight/60 border-white/5 text-typography-secondary hover:text-white hover:border-accent-cyan/30"
                      }`}
                    >
                      <span className={isActive ? "text-accent-cyan" : "text-typography-muted"}>
                        {tab.icon}
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Floating Tab Content Panel */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <GlassPanel variant="default" className="p-6 space-y-4">
                  {activeTab === "frontend" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-white text-base">
                          Frontend Development Craft
                        </h4>
                        <Badge variant="cyan">CORE</Badge>
                      </div>
                      <BodyText variant="secondary" size="sm">
                        Building component-driven applications with Next.js App Router, React 19, and
                        TypeScript. Dedicated to clean module separation, type safety, deterministic
                        state patterns, and zero-compromise bundle optimization.
                      </BodyText>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <InterestPill label="React 19" category="frontend" />
                        <InterestPill label="Next.js App Router" category="frontend" />
                        <InterestPill label="TypeScript" category="frontend" />
                        <InterestPill label="Tailwind CSS" category="frontend" />
                        <InterestPill label="Clean Architecture" category="frontend" />
                      </div>
                    </div>
                  )}

                  {activeTab === "design" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-white text-base">
                          UI/UX & Design Systems
                        </h4>
                        <Badge variant="neutral">CREATIVE</Badge>
                      </div>
                      <BodyText variant="secondary" size="sm">
                        Crafting sophisticated futuristic interfaces and glassmorphic design systems.
                        Obsessed with micro-interactions, responsive typography hierarchies, dark mode
                        contrast safety, and memorable user workflows.
                      </BodyText>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <InterestPill label="Design Tokens" category="design" />
                        <InterestPill label="Glassmorphism" category="design" />
                        <InterestPill label="HUD Interfaces" category="design" />
                        <InterestPill label="Motion Design" category="design" />
                        <InterestPill label="Accessibility" category="design" />
                      </div>
                    </div>
                  )}

                  {activeTab === "tech" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-white text-base">
                          Technical & 3D Web Exploration
                        </h4>
                        <Badge variant="cyan">ADVANCED</Badge>
                      </div>
                      <BodyText variant="secondary" size="sm">
                        Integrating real-time 3D elements into standard web pages using Three.js and
                        React Three Fiber. Utilizing GSAP for cinematic scroll-driven sequences and
                        Framer Motion for state-based physics animations.
                      </BodyText>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <InterestPill label="Three.js / WebGL" category="tech" />
                        <InterestPill label="React Three Fiber" category="tech" />
                        <InterestPill label="GSAP Timeline" category="tech" />
                        <InterestPill label="Framer Motion" category="tech" />
                        <InterestPill label="Shader Basics" category="tech" />
                      </div>
                    </div>
                  )}

                  {activeTab === "goals" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-white text-base">
                          Career Vision & Trajectory
                        </h4>
                        <Badge variant="red">OBJECTIVE</Badge>
                      </div>
                      <BodyText variant="secondary" size="sm">
                        Aiming to build cutting-edge digital experiences at high-impact teams. Seeking
                        opportunities where creative design and modern frontend engineering converge
                        to craft world-class web products.
                      </BodyText>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <InterestPill label="Creative Technologist" category="tech" />
                        <InterestPill label="Interactive Web Experiences" category="frontend" />
                        <InterestPill label="Next-Gen Frontend Systems" category="design" />
                      </div>
                    </div>
                  )}
                </GlassPanel>
              </motion.div>
            </div>
          </div>

          {/* Right Column (5 cols): Futuristic Holographic Digital ID Card */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassPanel variant="glow" corners className="p-6 sm:p-8 space-y-6 relative overflow-hidden">
                {/* Holographic scanner laser line animation */}
                <motion.div
                  animate={{ y: [0, 240, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_12px_#42D9F5] pointer-events-none z-20"
                />

                {/* ID Header */}
                <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-4">
                  <div className="flex items-center gap-2">
                    <ScanFace className="w-4 h-4 text-accent-cyan" />
                    <MonoLabel variant="silver" size="xs">
                      DIGITAL_IDENTITY // BIO_PASS
                    </MonoLabel>
                  </div>
                  <Badge variant="cyan" pulse>
                    VERIFIED
                  </Badge>
                </div>

                {/* Cybernetic Wireframe Avatar Frame */}
                <div className="relative aspect-square max-w-[280px] mx-auto rounded-2xl bg-background-midnight border-2 border-accent-cyan/40 shadow-holo-cyan flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  <CornerBrackets variant="cyan" size="md" />

                  {/* Holographic Avatar Graphic with User Portrait */}
                  <div className="relative w-28 h-28 rounded-full border-2 border-accent-cyan/60 p-0.5 bg-background-navy/80 shadow-[0_0_20px_rgba(66,217,245,0.35)] mb-4 overflow-hidden group">
                    <Image
                      src="/profile.jpg"
                      alt="Akshath CH"
                      width={112}
                      height={112}
                      className="w-full h-full object-cover object-[center_18%] rounded-full transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                    {/* Subtle holographic cyan scan overlay */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-accent-cyan/20 via-transparent to-transparent pointer-events-none" />
                    {/* Pulsing beacon in avatar corner */}
                    <span className="absolute top-1 right-2 w-3 h-3 rounded-full bg-accent-cyan animate-ping pointer-events-none" />
                  </div>

                  <h3 className="font-display font-bold text-white text-xl">
                    AKSHATH CH
                  </h3>
                  <span className="font-mono text-xs text-accent-cyan mt-1">
                    CREATIVE FRONTEND DEVELOPER
                  </span>
                  <span className="font-mono text-[10px] text-typography-muted mt-0.5">
                    ID: DEV-2026-CH // LEVEL 4
                  </span>
                </div>

                {/* Telemetry Metrics & Specs */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-lg bg-background-midnight/80 border border-white/5 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-typography-muted">LOCATION:</span>
                      <span className="text-white">Davangere, Karnataka, India</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-typography-muted">PRIMARY FOCUS:</span>
                      <span className="text-accent-cyan">Next.js + Three.js</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-typography-muted">CLEARANCE:</span>
                      <span className="text-emerald-400 font-semibold">PRODUCTION READY</span>
                    </div>
                  </div>

                  {/* Micro Diagnostics */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-2.5 rounded-lg bg-background-navy/30 border border-accent-cyan/15 text-center">
                      <span className="block text-[10px] text-typography-muted">WORK PROTOCOL</span>
                      <span className="text-xs font-bold text-white">MODERN WEB</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-background-navy/30 border border-accent-red/25 text-center">
                      <span className="block text-[10px] text-typography-muted">DESIGN INTEGRITY</span>
                      <span className="text-xs font-bold text-accent-red">PIXEL PERFECT</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Signature */}
                <div className="pt-2 border-t border-accent-cyan/10 flex items-center justify-between text-[11px] font-mono text-typography-muted">
                  <span>HOLO_PROFILE // STABLE</span>
                  <span className="text-accent-cyan flex items-center gap-1">
                    AUTHENTICATED <CheckCircle2 className="w-3.5 h-3.5 text-accent-cyan" />
                  </span>
                </div>
              </GlassPanel>
            </motion.div>

            {/* Quick Floating Highlight Widget */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <GlassPanel variant="subtle" className="p-4 flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="block font-mono text-[10px] text-typography-muted uppercase">
                    Core Philosophy
                  </span>
                  <span className="block font-sans text-xs text-typography-primary font-medium">
                    &ldquo;Code should be as elegant under the hood as it is on screen.&rdquo;
                  </span>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

