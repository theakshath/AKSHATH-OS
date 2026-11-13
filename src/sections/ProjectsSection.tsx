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
 * High-Resolution Holographic Preview Frame with Real Project Screenshots
 */
function ProjectLabPreview({
  project,
  isModal = false,
}: {
  project: ProjectItem;
  isModal?: boolean;
}) {
  const isRed = project.accent === "red";
  const borderClass = isRed
    ? "border-accent-red/40 group-hover:border-accent-red/80 shadow-holo-red"
    : "border-accent-cyan/35 group-hover:border-accent-cyan/80 shadow-holo-card";

  return (
    <div
      className={`relative w-full rounded-xl bg-background-midnight border ${borderClass} overflow-hidden group transition-all duration-500 ${
        isModal
          ? "aspect-[16/10] sm:aspect-[16/9]"
          : project.featured
          ? "aspect-[16/10] sm:aspect-[21/9]"
          : "aspect-[16/10]"
      }`}
    >
      {/* Corner Brackets */}
      <CornerBrackets variant={isRed ? "red" : "cyan"} size="sm" />

      {/* Top Holographic HUD Bar */}
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-b from-background-midnight/90 via-background-midnight/70 to-transparent border-b border-white/10 font-mono text-[10px] sm:text-[11px] backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full animate-pulse ${
              isRed
                ? "bg-accent-red shadow-[0_0_8px_#FF303B]"
                : "bg-accent-cyan shadow-[0_0_8px_#42D9F5]"
            }`}
          />
          <span className="text-white font-bold tracking-wider">
            {`SYS://${project.id.toUpperCase().replace(/-/g, "_")}`}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-typography-muted">
          <span
            className={
              isRed ? "text-accent-red font-semibold" : "text-accent-cyan font-semibold"
            }
          >
            {project.badge.toUpperCase()}
          </span>
          <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-white">
            {project.telemetry.metrics}
          </span>
        </div>
      </div>

      {/* Holographic Laser Scanner Sweep */}
      <motion.div
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        className={`absolute inset-x-0 h-[2px] pointer-events-none z-20 ${
          isRed
            ? "bg-gradient-to-r from-transparent via-accent-red to-transparent shadow-[0_0_15px_#FF303B]"
            : "bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_15px_#42D9F5]"
        }`}
      />

      {/* Real Project Screenshot Image */}
      <div className="relative w-full h-full">
        <Image
          src={project.image}
          alt={`${project.title} - ${project.category}`}
          fill
          priority={project.featured}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 60vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Ambient Glass Gradients for Legibility & Holographic Look */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-midnight via-transparent to-transparent opacity-80 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-background-midnight/60 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Bottom Telemetry HUD Ribbon */}
      <div className="absolute bottom-0 inset-x-0 z-20 flex items-center justify-between px-3.5 py-2 bg-gradient-to-t from-background-midnight via-background-midnight/80 to-transparent border-t border-white/10 font-mono text-[10px] text-typography-muted backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">{project.telemetry.engine}</span>
          <span className="hidden md:inline text-white/30">•</span>
          <span className="hidden md:inline text-typography-secondary">
            {project.telemetry.specialFeature}
          </span>
        </div>

        <div className="flex items-center gap-1 font-semibold">
          <span className={isRed ? "text-accent-red" : "text-accent-cyan"}>
            {isModal ? "LIVE PREVIEW" : "EXPAND CASE STUDY"}
          </span>
          <ArrowUpRight
            className={`w-3 h-3 ${
              isRed ? "text-accent-red" : "text-accent-cyan"
            } transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
          />
        </div>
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
                <ProjectLabPreview project={activeModalProject} isModal />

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
