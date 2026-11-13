"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Terminal,
  Activity,
  ShieldCheck,
  Zap,
  Layers,
  ArrowUpRight,
  X,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Eye,
  GitBranch,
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
import { PROJECTS_DATA, ProjectItem } from "@/data/projects";

/**
 * Futuristic Simulated Holographic UI Mockup
 */
function HolographicUIMockup({ project }: { project: ProjectItem }) {
  const isNaviSaathi = project.id === "navisaathi-ai";

  return (
    <div className="relative w-full aspect-[16/10] rounded-xl bg-background-midnight/90 border border-accent-cyan/25 overflow-hidden flex flex-col justify-between p-4 group-hover:border-accent-cyan/60 transition-all duration-500">
      {/* Specular scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />
      <motion.div
        animate={{ y: [0, 160, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_10px_#42D9F5] pointer-events-none z-10"
      />

      {/* Top HUD status bar */}
      <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-2.5 font-mono text-[11px] relative z-10">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              project.accent === "red"
                ? "bg-accent-red shadow-[0_0_6px_#FF303B]"
                : "bg-accent-cyan shadow-[0_0_6px_#42D9F5]"
            } animate-pulse`}
          />
          <span className="text-white font-bold">{project.id.toUpperCase()} {"//"} UI_V2</span>
        </div>
        <div className="flex items-center gap-3 text-typography-muted">
          <span>LATENCY: {project.telemetry.latency}</span>
          <span className="hidden sm:inline">ACC: {project.telemetry.reliability}</span>
        </div>
      </div>

      {/* Central Visual Telemetry Display */}
      <div className="relative flex-1 flex items-center justify-center my-2 overflow-hidden">
        {isNaviSaathi ? (
          // NaviSaathi: Optical Vision & Spatial Audio Node Grid
          <div className="w-full h-full flex flex-col items-center justify-center relative p-3 text-center">
            <div className="relative w-28 h-28 rounded-full border border-dashed border-accent-cyan/40 flex items-center justify-center animate-[spin_24s_linear_infinite]">
              <div className="w-20 h-20 rounded-full border border-accent-cyan/60 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center text-accent-cyan shadow-holo-cyan">
                  <Eye className="w-5 h-5" />
                </div>
              </div>
              <span className="absolute -top-1 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_6px_#42D9F5]" />
              <span className="absolute -bottom-1 w-2 h-2 rounded-full bg-accent-red shadow-[0_0_6px_#FF303B]" />
            </div>

            <div className="mt-2 font-mono text-[10px] text-accent-cyan flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
              <span>SPATIAL_BINAURAL_FIELD: ACTIVE</span>
            </div>
          </div>
        ) : (
          // Disruption Healer: Circuit Breaker & Health Cluster
          <div className="w-full h-full flex flex-col items-center justify-center relative p-3">
            <div className="w-full grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-lg bg-background-navy/50 border border-accent-cyan/20 text-center font-mono">
                <span className="block text-[9px] text-typography-muted">CLUSTER_A</span>
                <span className="text-xs text-white font-bold">100% OK</span>
              </div>
              <div className="p-2.5 rounded-lg bg-background-navy/50 border border-accent-red/35 text-center font-mono shadow-holo-red">
                <span className="block text-[9px] text-accent-red">HEALING_B</span>
                <span className="text-xs text-accent-red font-bold">RECOVERED</span>
              </div>
              <div className="p-2.5 rounded-lg bg-background-navy/50 border border-accent-cyan/20 text-center font-mono">
                <span className="block text-[9px] text-typography-muted">GATEWAY</span>
                <span className="text-xs text-emerald-400 font-bold">NOMINAL</span>
              </div>
            </div>

            <div className="mt-3 font-mono text-[10px] text-typography-secondary flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-accent-red animate-pulse" />
              <span>AUTONOMOUS_CIRCUIT_TRIPPER: ARMED</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Telemetry Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 font-mono text-[10px] text-typography-muted relative z-10">
        <span>ARCH: {project.telemetry.architecture}</span>
        <span className="text-accent-cyan flex items-center gap-1">
          LIVE_TELEMETRY <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Lighting */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-1/3 left-1/4 pointer-events-none"
      />
      <AmbientGlow
        color="red"
        size="md"
        intensity="subtle"
        className="bottom-1/3 right-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="04 // FEATURED ENGINEERING WORK"
            title="Holographic Project"
            highlight="Showcase"
            description="Production-grade platforms engineered for accessibility, high resilience, and interactive real-time performance."
          />
        </motion.div>

        {/* 2-Column Featured Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <GlassPanel
                variant={project.accent === "red" ? "alert" : "glow"}
                corners
                interactive
                className="p-6 sm:p-8 flex flex-col justify-between h-full group"
              >
                <div className="space-y-6">
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-4">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-accent-cyan" />
                      <MonoLabel variant="silver" size="xs">
                        {project.category}
                      </MonoLabel>
                    </div>
                    <Badge
                      variant={project.accent === "red" ? "red" : "cyan"}
                      pulse={project.status === "ONLINE" || project.status === "ACTIVE_DEPLOYMENT"}
                    >
                      {project.status}
                    </Badge>
                  </div>

                  {/* Large Floating Holographic Preview Panel */}
                  <div
                    onClick={() => setActiveModalProject(project)}
                    className="cursor-pointer overflow-hidden rounded-xl"
                  >
                    <HolographicUIMockup project={project} />
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-2">
                    <div
                      onClick={() => setActiveModalProject(project)}
                      className="cursor-pointer group-hover:text-accent-cyan transition-colors"
                    >
                      <HoloHeading as="h3" size="lg" className="group-hover:text-accent-cyan transition-colors">
                        {project.title}
                      </HoloHeading>
                    </div>
                    <BodyText variant="secondary" size="md">
                      {project.tagline}
                    </BodyText>
                  </div>

                  {/* Problem & Solution Snippet */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-lg bg-background-midnight/80 border border-white/5 space-y-1">
                      <span className="text-accent-red font-semibold block text-[10px] uppercase">
                        CHALLENGE
                      </span>
                      <p className="font-sans text-typography-secondary text-xs line-clamp-2">
                        {project.problem}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-background-midnight/80 border border-accent-cyan/15 space-y-1">
                      <span className="text-accent-cyan font-semibold block text-[10px] uppercase">
                        INNOVATION
                      </span>
                      <p className="font-sans text-typography-secondary text-xs line-clamp-2">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-background-navy/60 border border-white/10 text-typography-secondary group-hover:border-accent-cyan/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-accent-cyan/15">
                  <HoloButton
                    variant={project.accent === "red" ? "secondary" : "primary"}
                    size="sm"
                    glow
                    onClick={() => setActiveModalProject(project)}
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Inspect Case Study
                  </HoloButton>

                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[120px]"
                  >
                    <HoloButton
                      variant="outline"
                      size="sm"
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                      className="w-full"
                    >
                      Live Demo
                    </HoloButton>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <HoloButton
                      variant="ghost"
                      size="sm"
                      icon={<Code2 className="w-4 h-4" />}
                      aria-label="View source repository"
                    />
                  </a>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Comprehensive Detailed Project Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-background-midnight/85 backdrop-blur-md"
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
                variant="glow"
                corners
                className="p-6 sm:p-10 space-y-8 bg-background-midnight/95 border-accent-cyan/50 shadow-holo-card-hover"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between border-b border-accent-cyan/15 pb-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <HoloHeading as="h3" size="xl">
                        {activeModalProject.title}
                      </HoloHeading>
                      <Badge
                        variant={activeModalProject.accent === "red" ? "red" : "cyan"}
                      >
                        {activeModalProject.badge}
                      </Badge>
                    </div>
                    <MonoLabel variant="silver" size="xs">
                      DISCIPLINE: {activeModalProject.category.toUpperCase()}
                    </MonoLabel>
                  </div>

                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/60 transition-colors"
                    aria-label="Close case study dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Telemetry Mockup Preview */}
                <HolographicUIMockup project={activeModalProject} />

                {/* Project Overview */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    01 // PROJECT OVERVIEW
                  </MonoLabel>
                  <BodyText variant="primary" size="md">
                    {activeModalProject.overview}
                  </BodyText>
                </div>

                {/* Problem & Solution Deep Dive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background-navy/30 border border-accent-red/25 space-y-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-accent-red" />
                      <span className="font-mono text-xs font-bold text-accent-red uppercase">
                        The Problem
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

                {/* Workflow Breakdown */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    02 // ARCHITECTURE WORKFLOW
                  </MonoLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeModalProject.workflow.map((w) => (
                      <div
                        key={w.step}
                        className="p-3.5 rounded-lg bg-background-midnight/90 border border-white/5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-accent-cyan">
                            STAGE {w.step}
                          </span>
                        </div>
                        <h4 className="font-display font-semibold text-white text-xs">
                          {w.title}
                        </h4>
                        <p className="font-sans text-[11px] text-typography-secondary leading-relaxed">
                          {w.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    03 // KEY SYSTEM CAPABILITIES
                  </MonoLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeModalProject.keyFeatures.map((feat) => (
                      <div
                        key={feat.title}
                        className="p-3.5 rounded-lg bg-background-navy/40 border border-white/5 space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                          <span className="font-display font-semibold text-white text-xs">
                            {feat.title}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-typography-secondary leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Challenges & Solutions */}
                <div className="space-y-3">
                  <MonoLabel variant="muted" size="xs">
                    04 // ENGINEERING HURDLES RESOLVED
                  </MonoLabel>
                  <div className="space-y-3">
                    {activeModalProject.challengesAndSolutions.map((cs, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/15 space-y-1.5 font-mono text-xs"
                      >
                        <div className="text-typography-muted">
                          <span className="text-accent-red font-bold">HURDLE:</span> {cs.challenge}
                        </div>
                        <div className="text-white">
                          <span className="text-accent-cyan font-bold">RESOLUTION:</span> {cs.solution}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Badges */}
                <div className="space-y-2">
                  <MonoLabel variant="muted" size="xs">
                    TECHNOLOGY STACK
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
                        variant="primary"
                        size="md"
                        glow
                        icon={<ExternalLink className="w-4 h-4" />}
                      >
                        Launch Live Demo
                      </HoloButton>
                    </a>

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
                        View Source Code
                      </HoloButton>
                    </a>
                  </div>

                  <HoloButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveModalProject(null)}
                  >
                    Close Case Study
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
