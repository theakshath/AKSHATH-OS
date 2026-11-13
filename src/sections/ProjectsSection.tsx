"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Terminal,
  ArrowUpRight,
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Star,
  Monitor,
  Smartphone,
  Tablet,
  Sparkles,
  Layers,
  Activity,
  Maximize2,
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
import { REAL_PROJECTS_DATA, ProjectItem } from "@/data/projects";

/**
 * Floating 3D Code Editor Component (Inspired directly by reference image)
 */
function FloatingCodeEditor() {
  return (
    <div className="rounded-xl bg-[#030708]/95 border border-accent-cyan/35 shadow-[0_0_35px_rgba(0,255,136,0.18)] overflow-hidden font-mono text-xs backdrop-blur-xl">
      {/* Window Titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#081216] border-b border-accent-cyan/20">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-[10px] text-accent-cyan font-bold">
            A
          </div>
          <span className="text-white text-[11px] font-bold tracking-wider">
            AKSHATH CH | CODE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/10 hover:bg-white/20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10 hover:bg-white/20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-accent-red/60 hover:bg-accent-red inline-block" />
        </div>
      </div>

      <div className="grid grid-cols-12 min-h-[290px]">
        {/* Explorer Sidebar */}
        <div className="col-span-4 border-r border-accent-cyan/15 bg-[#020507] p-3 text-[11px] space-y-2 text-typography-muted">
          <div className="text-[10px] uppercase font-bold text-accent-cyan tracking-wider flex items-center justify-between">
            <span>EXPLORER</span>
            <span className="text-[9px] text-typography-muted">•••</span>
          </div>
          <div className="space-y-1 text-typography-secondary pl-1 text-[11px]">
            <div className="text-white flex items-center gap-1.5 font-semibold">
              <span className="text-accent-cyan text-[9px]">▼</span> CODE
            </div>
            <div className="pl-3 text-typography-muted">▶ about</div>
            <div className="pl-3 text-white flex items-center gap-1 font-semibold">
              <span className="text-accent-cyan text-[9px]">▼</span> src
            </div>
            <div className="pl-5 text-accent-cyan flex items-center gap-1">
              <span>📄</span> index.ts
            </div>
            <div className="pl-5 text-typography-secondary flex items-center gap-1">
              <span>📄</span> projects.ts
            </div>
            <div className="pl-5 text-typography-secondary flex items-center gap-1">
              <span>📄</span> main.ts
            </div>
          </div>
        </div>

        {/* Code Content */}
        <div className="col-span-8 p-3.5 bg-[#030708]/90 overflow-x-auto text-[11px] leading-relaxed">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5 text-[10px] text-typography-muted">
            <span className="text-accent-cyan font-bold">CODE_GENESIS.TS</span>
            <span>✕</span>
          </div>
          <div className="space-y-0.5">
            <div>
              <span className="text-typography-muted mr-2.5">1</span>
              <span className="text-typography-muted">{"// AKSHATH CH // PORTFOLIO"}</span>
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">2</span>
              <span className="text-[#F43F5E]">export const</span>{" "}
              <span className="text-accent-cyan">projects</span> = [
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">3</span> &nbsp;&#123; id:{" "}
              <span className="text-emerald-400">&quot;solarverse&quot;</span>, type:{" "}
              <span className="text-accent-cyan">&quot;3D/WebGL&quot;</span> &#125;,
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">4</span> &nbsp;&#123; id:{" "}
              <span className="text-emerald-400">&quot;enterprise&quot;</span>, type:{" "}
              <span className="text-accent-cyan">&quot;Telemetry&quot;</span> &#125;,
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">5</span> &nbsp;&#123; id:{" "}
              <span className="text-emerald-400">&quot;resumeai&quot;</span>, type:{" "}
              <span className="text-accent-cyan">&quot;AI/ATS&quot;</span> &#125;,
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">6</span> &nbsp;&#123; id:{" "}
              <span className="text-emerald-400">&quot;healer&quot;</span>, type:{" "}
              <span className="text-accent-red">&quot;LangGraph&quot;</span> &#125;
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">7</span> ];
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">8</span>
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">9</span>
              <span className="text-[#F43F5E]">function</span>{" "}
              <span className="text-accent-cyan">launchHoloLab</span>() &#123;
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">10</span> &nbsp;
              <span className="text-[#F43F5E]">return</span> &#123; status:{" "}
              <span className="text-emerald-400">&quot;ONLINE&quot;</span>, fps: 60 &#125;;
            </div>
            <div>
              <span className="text-typography-muted mr-2.5">11</span> &#125;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3D Holographic Project Card (Exact Style & Texture from Reference)
 */
function HolographicDeckCard({
  project,
  onOpenModal,
}: {
  project: ProjectItem;
  onOpenModal: (proj: ProjectItem) => void;
}) {
  const isRed = project.accent === "red";
  const glowBorder = isRed
    ? "border-accent-red/50 hover:border-accent-red shadow-[0_0_25px_rgba(255,48,59,0.3)] hover:shadow-[0_0_40px_rgba(255,48,59,0.5)]"
    : "border-accent-cyan/45 hover:border-accent-cyan shadow-[0_0_25px_rgba(0,255,136,0.3)] hover:shadow-[0_0_40px_rgba(0,255,136,0.55)]";

  return (
    <div
      onClick={() => onOpenModal(project)}
      className={`relative rounded-2xl bg-gradient-to-b from-[#081216] to-[#030708] border-2 ${glowBorder} p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer group transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] overflow-hidden`}
    >
      {/* Specular Edge Top Highlight */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

      {/* Scanning Laser Line */}
      <motion.div
        animate={{ y: ["-100%", "250%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        className={`absolute inset-x-0 h-[2px] pointer-events-none z-20 ${
          isRed
            ? "bg-gradient-to-r from-transparent via-accent-red to-transparent shadow-[0_0_15px_#FF303B]"
            : "bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_15px_#00FF88]"
        }`}
      />

      <div className="space-y-3">
        {/* Card Header: Project Name & Triple-Dot Options */}
        <div className="flex items-center justify-between font-mono text-[11px] pb-2 border-b border-white/10">
          <span className="text-white font-bold tracking-wider truncate">
            {project.title.toUpperCase()}
          </span>
          <span className="text-typography-muted tracking-widest text-[10px] ml-2">•••</span>
        </div>

        {/* Real Screenshot Preview in Crystal Glass Box */}
        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/60 border border-white/10 group-hover:border-accent-cyan/60 transition-all">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
            priority={project.featured}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-midnight/80 via-transparent to-transparent pointer-events-none" />

          {/* Quick Expand Icon on Hover */}
          <div className="absolute top-2 right-2 p-1.5 rounded-md bg-background-midnight/80 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5 text-accent-cyan" />
          </div>
        </div>

        {/* ⭐ STATS Bar (Exact match to reference image) */}
        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-background-navy/60 border border-white/5 font-mono text-[10px]">
          <div className="flex items-center gap-1 text-amber-400 font-bold">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>STATS</span>
          </div>
          <div className="flex items-center gap-2 text-typography-muted">
            <span className={isRed ? "text-accent-red font-semibold" : "text-accent-cyan font-semibold"}>
              {project.telemetry.metrics}
            </span>
          </div>
        </div>

        {/* Project Title & Short Description */}
        <div className="space-y-1">
          <h4 className="font-display font-bold text-white text-base group-hover:text-accent-cyan transition-colors">
            {project.title}
          </h4>
          <p className="font-sans text-xs text-typography-secondary line-clamp-2 leading-relaxed">
            {project.overview}
          </p>
        </div>
      </div>

      {/* Card Footer: Quick Actions */}
      <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
        <span className="text-typography-muted text-[10px]">INSPECT CASE STUDY</span>
        <span
          className={`flex items-center gap-1 font-bold ${
            isRed ? "text-accent-red" : "text-accent-cyan"
          }`}
        >
          VIEW <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28 overflow-hidden bg-background-midnight">
      {/* Top Left SHOWCASE.DEV Label from Reference Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center justify-between font-mono text-xs text-typography-muted">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-widest">SHOWCASE.DEV</span>
            <span className="text-white/20">{"//"}</span>
            <span className="text-accent-cyan">AKSHATH_INNOVATION_LAB</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#00FF88] animate-pulse" />
            <span className="text-emerald-400 font-semibold">4 PLATFORMS DEPLOYED</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MASTER HOLOGRAPHIC STATION FRAME (The Giant Glowing Border Screen in Image)
         ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl bg-[#030708]/90 border-2 border-accent-cyan/40 shadow-[0_0_60px_rgba(0,255,136,0.22)] p-6 sm:p-10 overflow-hidden backdrop-blur-2xl space-y-10">
          
          {/* Subtle Constellation Lines Background Overlay */}
          <div className="absolute inset-0 holo-grid-bg opacity-30 pointer-events-none" />

          {/* Master Station Header: Subtitle, "MODERN PORTFOLIO" & Nav Tabs */}
          <div className="relative z-10 text-center space-y-3">
            <p className="font-mono text-xs sm:text-sm text-typography-muted tracking-widest uppercase font-semibold">
              AKSHATH CH | FUTURISTIC DEVELOPER
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase drop-shadow-[0_0_35px_rgba(0,255,136,0.4)]">
              MODERN PORTFOLIO
            </h2>

            {/* Pill Navigation from Reference Header */}
            <div className="flex items-center justify-center gap-5 pt-2 font-mono text-xs text-typography-secondary">
              <a href="#overview" className="hover:text-white transition-colors">
                ABOUT
              </a>
              <span className="text-accent-cyan font-bold border-b-2 border-accent-cyan pb-1 shadow-[0_0_10px_rgba(0,255,136,0.4)]">
                PROJECTS
              </span>
              <a href="#skills" className="hover:text-white transition-colors">
                SKILLS
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                CONTACT
              </a>
            </div>
          </div>

          {/* =========================================================================
              SHOWCASE STAGE: Left Floating IDE Code Window + 4 Floating 3D Cards
             ========================================================================= */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 4 Cols: VS Code Window from Reference */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4"
            >
              <FloatingCodeEditor />
            </motion.div>

            {/* Right 8 Cols: The 4 3D Holographic Project Cards in a Responsive Grid */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {REAL_PROJECTS_DATA.map((project) => (
                <HolographicDeckCard
                  key={project.id}
                  project={project}
                  onOpenModal={setActiveModalProject}
                />
              ))}
            </motion.div>
          </div>

          {/* =========================================================================
              BOTTOM HUD: "RESPONSIVE LAYOUT PREVIEW" + "LATEST ACHIEVEMENTS"
             ========================================================================= */}
          <div className="relative z-10 pt-6 border-t border-accent-cyan/20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Pod: Responsive Layout Preview */}
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-xs font-bold text-white tracking-wider block">
                RESPONSIVE LAYOUT PREVIEW
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {/* Mobile Preview Frame */}
                <div className="p-2.5 rounded-xl bg-background-navy/60 border border-accent-cyan/30 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-accent-cyan" />
                  <span className="font-mono text-[11px] text-white">Mobile View</span>
                  <span className="text-[10px] text-emerald-400 font-mono">100% Fluid</span>
                </div>

                {/* Tablet Preview Frame */}
                <div className="p-2.5 rounded-xl bg-background-navy/60 border border-accent-cyan/30 flex items-center gap-2">
                  <Tablet className="w-4 h-4 text-accent-cyan" />
                  <span className="font-mono text-[11px] text-white">Tablet Grid</span>
                  <span className="text-[10px] text-emerald-400 font-mono">Touch-Optimized</span>
                </div>

                {/* Desktop Preview Frame */}
                <div className="p-2.5 rounded-xl bg-background-navy/60 border border-accent-cyan/30 flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-accent-cyan" />
                  <span className="font-mono text-[11px] text-white">Ultra-Wide</span>
                  <span className="text-[10px] text-emerald-400 font-mono">60 FPS WebGL</span>
                </div>
              </div>
            </div>

            {/* Right Pod: Latest Achievements & System Status */}
            <div className="lg:col-span-5 space-y-3 lg:border-l lg:border-accent-cyan/15 lg:pl-6">
              <span className="font-mono text-xs font-bold text-white tracking-wider block">
                LATEST ACHIEVEMENTS
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-full bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_12px_rgba(0,255,136,0.3)]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>STATUS: PRODUCTION READY</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-background-navy/60 border border-white/10 text-typography-secondary font-mono text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>4 LIVE REPOSITORIES</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* =========================================================================
          DETAILED PROJECT CASE STUDY MODAL (Interactive Deep Dive)
         ========================================================================= */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-[#030708]/90 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-3xl z-10 max-h-[90vh] overflow-y-auto scrollbar-none"
            >
              <GlassPanel
                variant={activeModalProject.accent === "red" ? "alert" : "glow"}
                corners
                className="p-6 sm:p-10 space-y-8 bg-[#030708]/95 border-accent-cyan/50 shadow-[0_0_45px_rgba(0,255,136,0.3)]"
              >
                {/* Header & Back Button */}
                <div className="flex items-start justify-between border-b border-accent-cyan/15 pb-5">
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveModalProject(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-cyan hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>BACK_TO_PROJECTS</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-2xl font-bold text-accent-cyan">
                        {activeModalProject.number}
                      </span>
                      <HoloHeading as="h3" size="xl">
                        {activeModalProject.title}
                      </HoloHeading>
                      <Badge variant={activeModalProject.accent === "red" ? "red" : "cyan"}>
                        {activeModalProject.badge}
                      </Badge>
                    </div>

                    <MonoLabel variant="silver" size="xs">
                      CATEGORY: {activeModalProject.category.toUpperCase()}
                    </MonoLabel>
                  </div>

                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/60 transition-colors"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* High-Resolution Screenshot Preview */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-accent-cyan/40 shadow-holo-card">
                  <Image
                    src={activeModalProject.image}
                    alt={activeModalProject.title}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-midnight/80 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Overview */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    01 // PROJECT OVERVIEW
                  </MonoLabel>
                  <BodyText variant="primary" size="md">
                    {activeModalProject.overview}
                  </BodyText>
                </div>

                {/* Problem & Solution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background-navy/30 border border-accent-red/25 space-y-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-accent-red" />
                      <span className="font-mono text-xs font-bold text-accent-red uppercase">
                        The Challenge
                      </span>
                    </div>
                    <BodyText variant="secondary" size="sm">
                      {activeModalProject.problem}
                    </BodyText>
                  </div>

                  <div className="p-4 rounded-xl bg-background-navy/30 border border-accent-cyan/25 space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent-cyan" />
                      <span className="font-mono text-xs font-bold text-accent-cyan uppercase">
                        The Engineered Solution
                      </span>
                    </div>
                    <BodyText variant="secondary" size="sm">
                      {activeModalProject.solution}
                    </BodyText>
                  </div>
                </div>

                {/* Key Features List */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    02 // ARCHITECTURE FEATURES
                  </MonoLabel>
                  <div className="space-y-2">
                    {activeModalProject.features.map((feat, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg bg-background-navy/40 border border-white/5 flex items-start gap-2.5 text-xs font-sans text-typography-secondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan flex-shrink-0 mt-0.5" />
                        <span className="text-white font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Badges */}
                <div className="space-y-2">
                  <MonoLabel variant="muted" size="xs">
                    03 // TECHNOLOGY STACK
                  </MonoLabel>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md text-xs font-mono bg-background-navy/80 border border-accent-cyan/30 text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Links */}
                <div className="pt-6 border-t border-accent-cyan/15 flex flex-wrap items-center gap-4">
                  <a
                    href={activeModalProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <HoloButton
                      variant={activeModalProject.accent === "red" ? "secondary" : "primary"}
                      size="md"
                      glow
                      icon={<ExternalLink className="w-4 h-4" />}
                      className="w-full"
                    >
                      Open Live Application
                    </HoloButton>
                  </a>

                  {activeModalProject.githubUrl && (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <HoloButton
                        variant="outline"
                        size="md"
                        icon={<Code2 className="w-4 h-4" />}
                        className="w-full"
                      >
                        View Source Repository
                      </HoloButton>
                    </a>
                  )}
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
