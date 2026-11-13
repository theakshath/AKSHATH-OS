"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Terminal,
  ArrowUpRight,
  X,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  FileText,
  Bot,
  ArrowLeft,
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
import { REAL_PROJECTS_DATA, ProjectItem } from "@/data/projects";

/**
 * Interactive Futuristic Holographic Preview Mockups for each project
 */
function ProjectLabPreview({ project }: { project: ProjectItem }) {
  if (project.id === "solarverse") {
    return (
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl bg-background-midnight/90 border border-accent-cyan/30 overflow-hidden flex flex-col justify-between p-4 group-hover:border-accent-cyan/70 transition-all duration-500 shadow-holo-card">
        {/* Specular scanline */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
        <motion.div
          animate={{ y: [0, 200, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_12px_#42D9F5] pointer-events-none z-10"
        />

        {/* Top HUD status */}
        <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-2 font-mono text-[11px] relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5] animate-pulse" />
            <span className="text-white font-bold">{"SOLARVERSE // 3D_SPACE_LAB"}</span>
          </div>
          <div className="flex items-center gap-3 text-typography-muted">
            <span className="text-accent-cyan">AI_VOICE_GUIDE: ONLINE</span>
            <span className="hidden sm:inline">60 FPS WEBGL</span>
          </div>
        </div>

        {/* Central Planetary Orbital Visual Simulation */}
        <div className="relative flex-1 flex items-center justify-center my-3 overflow-hidden">
          {/* Central Sun */}
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-white via-accent-cyan to-white/90 shadow-[0_0_35px_rgba(66,217,245,0.7)] flex items-center justify-center animate-pulse">
            <div className="w-8 h-8 rounded-full border border-white/40 animate-ping" />
          </div>

          {/* Orbit Ring 1 (Inner Planet) */}
          <div className="absolute w-44 h-44 rounded-full border border-accent-cyan/30 animate-[spin_20s_linear_infinite]">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5]" />
          </div>

          {/* Orbit Ring 2 (Outer Planet with Moon) */}
          <div className="absolute w-72 h-72 rounded-full border border-dashed border-accent-cyan/20 animate-[spin_32s_linear_infinite_reverse]">
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]" />
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            </div>
          </div>

          {/* Telemetry coordinate box */}
          <div className="absolute bottom-1 right-2 px-2.5 py-1 rounded bg-background-midnight/80 border border-white/10 font-mono text-[10px] text-typography-muted">
            CAMERA_POS: [0.0, 12.4, 45.0]
          </div>
        </div>

        {/* Bottom Specs */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[10px] text-typography-muted relative z-10">
          <span>ORBITAL_SIMULATION: KINEMATIC</span>
          <span className="text-accent-cyan flex items-center gap-1">
            EXPLORE SOLAR SYSTEM <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    );
  }

  if (project.id === "akshath-enterprise-engine") {
    return (
      <div className="relative w-full aspect-[16/10] rounded-xl bg-background-midnight/90 border border-accent-cyan/25 overflow-hidden flex flex-col justify-between p-4 group-hover:border-accent-cyan/60 transition-all duration-500 shadow-holo-card">
        {/* Top HUD */}
        <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-white font-bold">{"ENTERPRISE_ANALYTICS // HUD"}</span>
          </div>
          <span className="text-emerald-400 font-bold">LIVE TELEMETRY</span>
        </div>

        {/* Real-Time Data Visualization Grid */}
        <div className="my-2 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded bg-background-navy/50 border border-accent-cyan/20 text-center font-mono">
              <span className="block text-[9px] text-typography-muted">QUERY SPEED</span>
              <span className="text-xs text-accent-cyan font-bold">12ms</span>
            </div>
            <div className="p-2 rounded bg-background-navy/50 border border-white/10 text-center font-mono">
              <span className="block text-[9px] text-typography-muted">THROUGHPUT</span>
              <span className="text-xs text-white font-bold">2.4M evt/s</span>
            </div>
            <div className="p-2 rounded bg-background-navy/50 border border-accent-cyan/20 text-center font-mono">
              <span className="block text-[9px] text-typography-muted">SYSTEM LOAD</span>
              <span className="text-xs text-emerald-400 font-bold">24%</span>
            </div>
          </div>

          {/* Simulated Frequency Waveform Bars */}
          <div className="p-3 rounded-lg bg-background-midnight/90 border border-white/5 space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-typography-muted">
              <span>METRIC_BANDWIDTH</span>
              <span className="text-accent-cyan">OPTIMAL</span>
            </div>
            <div className="flex items-end gap-1.5 h-12 w-full pt-1">
              {[40, 65, 30, 85, 95, 60, 45, 90, 75, 55, 80, 100, 70, 85].map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-accent-cyan/30 rounded-t border-t border-accent-cyan transition-all duration-300 hover:bg-accent-cyan"
                  style={{ height: `${val}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[10px] text-typography-muted">
          <span>GLASSMORPHISM ENTERPRISE UI</span>
          <span className="text-accent-cyan">VIEW DASHBOARD →</span>
        </div>
      </div>
    );
  }

  if (project.id === "resumeai") {
    return (
      <div className="relative w-full aspect-[16/10] rounded-xl bg-background-midnight/90 border border-accent-cyan/25 overflow-hidden flex flex-col justify-between p-4 group-hover:border-accent-cyan/60 transition-all duration-500 shadow-holo-card">
        {/* Top HUD */}
        <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-white font-bold">{"RESUME_AI // ATS_SCANNER"}</span>
          </div>
          <Badge variant="cyan" className="text-[10px]">
            50+ TEMPLATES
          </Badge>
        </div>

        {/* ATS Document Scanner Simulation */}
        <div className="my-2 p-3 rounded-lg bg-background-navy/40 border border-accent-cyan/20 space-y-2.5 relative">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-typography-secondary">ATS MATCH SCORE:</span>
            <span className="text-accent-cyan font-bold text-sm">98.4% MATCH</span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-background-midnight rounded-full h-2 overflow-hidden border border-white/10">
            <div className="bg-gradient-to-r from-accent-cyan via-white to-accent-cyan h-full rounded-full w-[98%] shadow-holo-cyan" />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
            <div className="p-1.5 rounded bg-background-midnight/80 border border-white/5">
              <span className="text-typography-muted block">AI OPTIMIZER</span>
              <span className="text-white font-semibold">Impact Verbs: +42%</span>
            </div>
            <div className="p-1.5 rounded bg-background-midnight/80 border border-white/5">
              <span className="text-typography-muted block">MOCK INTERVIEW</span>
              <span className="text-emerald-400 font-semibold">Readiness: High</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[10px] text-typography-muted">
          <span>{"CAREER PLATFORM // FIREBASE"}</span>
          <span className="text-accent-cyan">VIEW PLATFORM →</span>
        </div>
      </div>
    );
  }

  // Disruption Healer
  return (
    <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl bg-background-midnight/90 border border-accent-red/35 overflow-hidden flex flex-col justify-between p-4 group-hover:border-accent-red/70 transition-all duration-500 shadow-holo-red">
      {/* Specular scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
      <motion.div
        animate={{ y: [0, 200, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-red to-transparent shadow-[0_0_12px_#FF303B] pointer-events-none z-10"
      />

      {/* Top HUD */}
      <div className="flex items-center justify-between border-b border-accent-red/20 pb-2 font-mono text-[11px] relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-red shadow-[0_0_8px_#FF303B] animate-pulse" />
          <span className="text-white font-bold">{"DISRUPTION_HEALER // LANGGRAPH_MULTI_AGENT"}</span>
        </div>
        <div className="flex items-center gap-3 text-typography-muted">
          <span className="text-accent-red">AUTONOMOUS AGENTS: 4 ACTIVE</span>
          <span className="hidden sm:inline">WHAT-IF SIMULATION: READY</span>
        </div>
      </div>

      {/* Multi-Agent Network Visual Map */}
      <div className="relative flex-1 flex flex-col items-center justify-center my-3 overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
          <div className="p-2.5 rounded-lg bg-background-navy/60 border border-accent-cyan/30 text-center font-mono">
            <span className="block text-[9px] text-typography-muted">AGENT 01</span>
            <span className="text-xs text-white font-bold">Supply Chain</span>
            <span className="block text-[8px] text-accent-cyan mt-0.5">Disruption Detect</span>
          </div>

          <div className="p-2.5 rounded-lg bg-background-navy/60 border border-accent-red/40 text-center font-mono shadow-holo-red">
            <span className="block text-[9px] text-accent-red">AGENT 02</span>
            <span className="text-xs text-white font-bold">Procurement</span>
            <span className="block text-[8px] text-accent-red mt-0.5">Vendor Re-route</span>
          </div>

          <div className="p-2.5 rounded-lg bg-background-navy/60 border border-accent-cyan/30 text-center font-mono">
            <span className="block text-[9px] text-typography-muted">AGENT 03</span>
            <span className="text-xs text-white font-bold">Logistics</span>
            <span className="block text-[8px] text-accent-cyan mt-0.5">Transit Healing</span>
          </div>

          <div className="p-2.5 rounded-lg bg-background-navy/60 border border-accent-cyan/30 text-center font-mono">
            <span className="block text-[9px] text-typography-muted">AGENT 04</span>
            <span className="text-xs text-white font-bold">Inventory</span>
            <span className="block text-[8px] text-accent-cyan mt-0.5">Buffer Rebalance</span>
          </div>
        </div>

        <div className="mt-2.5 font-mono text-[10px] text-typography-secondary flex items-center gap-2">
          <Bot className="w-3.5 h-3.5 text-accent-red animate-pulse" />
          <span>LANGGRAPH ORCHESTRATION: AUTONOMOUS RECOVERY PROTOCOL ACTIVE</span>
        </div>
      </div>

      {/* Bottom Specs */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[10px] text-typography-muted relative z-10">
        <span>{"ROLE-BASED WORKSPACES // PYTHON + FASTAPI"}</span>
        <span className="text-accent-red flex items-center gap-1 font-bold">
          INSPECT AGENT RECOVERY <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Holographic Lighting */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-1/4 left-10 pointer-events-none"
      />
      <AmbientGlow
        color="red"
        size="lg"
        intensity="subtle"
        className="bottom-1/4 right-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="04 // HOLOGRAPHIC INNOVATION LAB"
            title="Featured Real-World"
            highlight="Projects"
            description="Explore my four flagship engineering platforms. Displayed as floating holographic innovation modules with live demos and code repositories."
          />
        </motion.div>

        {/* Dynamic Asymmetric Grid: Visual Prominence for SolarVerse (01) & Disruption Healer (04) */}
        <div className="space-y-10">
          {/* 1. SOLARVERSE (Featured Wide Prominent Module) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassPanel
              variant="glow"
              corners
              interactive
              className="p-6 sm:p-10 space-y-6 group border-accent-cyan/40 hover:border-accent-cyan/80 shadow-holo-card"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-accent-cyan/15 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-accent-cyan">01</span>
                  <div className="h-6 w-[1px] bg-accent-cyan/30" />
                  <div>
                    <HoloHeading as="h3" size="lg" className="group-hover:text-accent-cyan transition-colors">
                      {REAL_PROJECTS_DATA[0].title}
                    </HoloHeading>
                    <MonoLabel variant="silver" size="xs">
                      {REAL_PROJECTS_DATA[0].category.toUpperCase()}
                    </MonoLabel>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="cyan" pulse>
                    FEATURED 3D LAB
                  </Badge>
                  <Badge variant="neutral">ONLINE</Badge>
                </div>
              </div>

              {/* Large Visual Preview */}
              <div
                onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[0])}
                className="cursor-pointer"
              >
                <ProjectLabPreview project={REAL_PROJECTS_DATA[0]} />
              </div>

              {/* Description & Specs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-2">
                  <BodyText variant="primary" size="md">
                    {REAL_PROJECTS_DATA[0].tagline}
                  </BodyText>
                  <BodyText variant="secondary" size="sm">
                    {REAL_PROJECTS_DATA[0].overview}
                  </BodyText>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {REAL_PROJECTS_DATA[0].techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-background-navy/70 border border-accent-cyan/25 text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={REAL_PROJECTS_DATA[0].demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <HoloButton
                      variant="primary"
                      size="md"
                      glow
                      icon={<ExternalLink className="w-4 h-4" />}
                      className="w-full"
                    >
                      Launch Live Demo
                    </HoloButton>
                  </a>

                  {REAL_PROJECTS_DATA[0].githubUrl && (
                    <a
                      href={REAL_PROJECTS_DATA[0].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <HoloButton
                        variant="outline"
                        size="md"
                        icon={<Code2 className="w-4 h-4" />}
                        className="w-full"
                      >
                        GitHub Repository
                      </HoloButton>
                    </a>
                  )}

                  <HoloButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[0])}
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                    className="w-full"
                  >
                    View Project Case Study
                  </HoloButton>
                </div>
              </div>
            </GlassPanel>
          </motion.div>

          {/* 2 & 3: PAIRED MODULES (Akshath Enterprise Engine & ResumeAI) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* PROJECT 02: AKSHATH ENTERPRISE ENGINE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <GlassPanel
                variant="default"
                corners
                interactive
                className="p-6 sm:p-8 flex flex-col justify-between h-full group border-accent-cyan/20 hover:border-accent-cyan/60"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xl font-bold text-accent-cyan">02</span>
                      <div className="h-5 w-[1px] bg-accent-cyan/30" />
                      <div>
                        <HoloHeading as="h4" size="md" className="group-hover:text-accent-cyan transition-colors">
                          {REAL_PROJECTS_DATA[1].title}
                        </HoloHeading>
                        <MonoLabel variant="silver" size="xs">
                          {REAL_PROJECTS_DATA[1].category}
                        </MonoLabel>
                      </div>
                    </div>
                    <Badge variant="cyan">{REAL_PROJECTS_DATA[1].status}</Badge>
                  </div>

                  {/* Preview */}
                  <div
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[1])}
                    className="cursor-pointer"
                  >
                    <ProjectLabPreview project={REAL_PROJECTS_DATA[1]} />
                  </div>

                  <div className="space-y-2">
                    <BodyText variant="primary" size="sm">
                      {REAL_PROJECTS_DATA[1].tagline}
                    </BodyText>
                    <BodyText variant="secondary" size="sm">
                      {REAL_PROJECTS_DATA[1].overview}
                    </BodyText>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {REAL_PROJECTS_DATA[1].techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-background-navy/60 border border-white/10 text-typography-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-5 mt-5 border-t border-accent-cyan/10">
                  <a
                    href={REAL_PROJECTS_DATA[1].demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <HoloButton
                      variant="primary"
                      size="sm"
                      glow
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                      className="w-full"
                    >
                      Live Demo
                    </HoloButton>
                  </a>

                  {REAL_PROJECTS_DATA[1].githubUrl && (
                    <a
                      href={REAL_PROJECTS_DATA[1].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HoloButton
                        variant="outline"
                        size="sm"
                        icon={<Code2 className="w-3.5 h-3.5" />}
                      >
                        GitHub
                      </HoloButton>
                    </a>
                  )}

                  <HoloButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[1])}
                  >
                    Details
                  </HoloButton>
                </div>
              </GlassPanel>
            </motion.div>

            {/* PROJECT 03: RESUMEAI */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassPanel
                variant="default"
                corners
                interactive
                className="p-6 sm:p-8 flex flex-col justify-between h-full group border-accent-cyan/20 hover:border-accent-cyan/60"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xl font-bold text-accent-cyan">03</span>
                      <div className="h-5 w-[1px] bg-accent-cyan/30" />
                      <div>
                        <HoloHeading as="h4" size="md" className="group-hover:text-accent-cyan transition-colors">
                          {REAL_PROJECTS_DATA[2].title}
                        </HoloHeading>
                        <MonoLabel variant="silver" size="xs">
                          {REAL_PROJECTS_DATA[2].category}
                        </MonoLabel>
                      </div>
                    </div>
                    <Badge variant="cyan">{REAL_PROJECTS_DATA[2].status}</Badge>
                  </div>

                  {/* Preview */}
                  <div
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[2])}
                    className="cursor-pointer"
                  >
                    <ProjectLabPreview project={REAL_PROJECTS_DATA[2]} />
                  </div>

                  <div className="space-y-2">
                    <BodyText variant="primary" size="sm">
                      {REAL_PROJECTS_DATA[2].tagline}
                    </BodyText>
                    <BodyText variant="secondary" size="sm">
                      {REAL_PROJECTS_DATA[2].overview}
                    </BodyText>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {REAL_PROJECTS_DATA[2].techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-background-navy/60 border border-white/10 text-typography-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-5 mt-5 border-t border-accent-cyan/10">
                  <a
                    href={REAL_PROJECTS_DATA[2].demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <HoloButton
                      variant="primary"
                      size="sm"
                      glow
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                      className="w-full"
                    >
                      Live Demo
                    </HoloButton>
                  </a>

                  {REAL_PROJECTS_DATA[2].githubUrl && (
                    <a
                      href={REAL_PROJECTS_DATA[2].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HoloButton
                        variant="outline"
                        size="sm"
                        icon={<Code2 className="w-3.5 h-3.5" />}
                      >
                        GitHub
                      </HoloButton>
                    </a>
                  )}

                  <HoloButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[2])}
                  >
                    Details
                  </HoloButton>
                </div>
              </GlassPanel>
            </motion.div>
          </div>

          {/* 4. DISRUPTION HEALER (Featured Wide Prominent Module with Neon Red Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassPanel
              variant="alert"
              corners
              interactive
              className="p-6 sm:p-10 space-y-6 group border-accent-red/35 hover:border-accent-red/70 shadow-holo-red"
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-accent-red/20 pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-accent-red">04</span>
                  <div className="h-6 w-[1px] bg-accent-red/40" />
                  <div>
                    <HoloHeading as="h3" size="lg" className="group-hover:text-accent-red transition-colors">
                      {REAL_PROJECTS_DATA[3].title}
                    </HoloHeading>
                    <MonoLabel variant="red" size="xs">
                      {REAL_PROJECTS_DATA[3].category.toUpperCase()}
                    </MonoLabel>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="red" pulse>
                    MULTI-AGENT AI CORE
                  </Badge>
                  <Badge variant="neutral">ACTIVE_SYSTEM</Badge>
                </div>
              </div>

              {/* Large Visual Preview */}
              <div
                onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[3])}
                className="cursor-pointer"
              >
                <ProjectLabPreview project={REAL_PROJECTS_DATA[3]} />
              </div>

              {/* Description & Specs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-2">
                  <BodyText variant="primary" size="md">
                    {REAL_PROJECTS_DATA[3].tagline}
                  </BodyText>
                  <BodyText variant="secondary" size="sm">
                    {REAL_PROJECTS_DATA[3].overview}
                  </BodyText>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {REAL_PROJECTS_DATA[3].techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-background-navy/70 border border-accent-red/30 text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={REAL_PROJECTS_DATA[3].demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <HoloButton
                      variant="secondary"
                      size="md"
                      glow
                      icon={<ExternalLink className="w-4 h-4" />}
                      className="w-full"
                    >
                      Launch Live Demo
                    </HoloButton>
                  </a>

                  <HoloButton
                    variant="outline"
                    size="md"
                    onClick={() => setActiveModalProject(REAL_PROJECTS_DATA[3])}
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                    className="w-full"
                  >
                    View Project Case Study
                  </HoloButton>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </div>

      {/* Comprehensive Detailed Project View Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-background-midnight/90 backdrop-blur-md"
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
                className="p-6 sm:p-10 space-y-8 bg-background-midnight/95 border-accent-cyan/50 shadow-holo-card-hover"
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

                {/* Visual Preview */}
                <ProjectLabPreview project={activeModalProject} />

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
                        className="px-3 py-1 rounded-md text-xs font-mono bg-background-navy/70 border border-accent-cyan/25 text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-accent-cyan/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={activeModalProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HoloButton
                        variant={activeModalProject.accent === "red" ? "secondary" : "primary"}
                        size="md"
                        glow
                        icon={<ExternalLink className="w-4 h-4" />}
                      >
                        Launch Live Demo
                      </HoloButton>
                    </a>

                    {activeModalProject.githubUrl && (
                      <a
                        href={activeModalProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <HoloButton
                          variant="outline"
                          size="md"
                          icon={<Code2 className="w-4 h-4" />}
                        >
                          GitHub Repository
                        </HoloButton>
                      </a>
                    )}
                  </div>

                  <HoloButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveModalProject(null)}
                  >
                    Back to Projects
                  </HoloButton>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
