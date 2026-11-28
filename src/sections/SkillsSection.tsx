"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  FileCode,
  Braces,
  Atom,
  Zap,
  Palette,
  MonitorSmartphone,
  Layers,
  Box,
  Activity,
  Sparkles,
  Server,
  Terminal,
  Cpu,
  Globe,
  Flame,
  Database,
  Bot,
  Network,
  GitBranch,
  GitPullRequest,
  X,
  CheckCircle2,
  ArrowRight,
  Orbit,
  Binary,
  RotateCcw,
  LayoutGrid,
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
} from "@/components/ui";
import { SKILLS_DATA, SKILL_CATEGORIES, SkillItem, SkillCategoryId } from "@/data/skills";

// Dynamic import of 3D Universe to prevent SSR issues
const DynamicSkillsUniverse3D = dynamic(
  () =>
    import("@/components/canvas/SkillsUniverse3D").then(
      (mod) => mod.SkillsUniverse3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[580px] sm:h-[650px] lg:h-[720px] rounded-2xl bg-gradient-to-b from-[#030708] to-[#081216] border border-accent-cyan/20 flex flex-col items-center justify-center p-6 space-y-4">
        <span className="w-8 h-8 rounded-full border-2 border-accent-cyan border-t-transparent animate-spin" />
        <span className="font-mono text-xs text-accent-cyan animate-pulse tracking-widest">
          INITIALIZING 3D SKILLS UNIVERSE...
        </span>
      </div>
    ),
  }
);

// Icon mapping helper
function getTechIcon(name: string, className = "w-4 h-4") {
  switch (name) {
    case "Code":
      return <Code className={className} />;
    case "FileCode":
      return <FileCode className={className} />;
    case "Braces":
      return <Braces className={className} />;
    case "Atom":
      return <Atom className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Binary":
      return <Binary className={className} />;
    case "Palette":
      return <Palette className={className} />;
    case "MonitorSmartphone":
      return <MonitorSmartphone className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Box":
      return <Box className={className} />;
    case "Orbit":
      return <Orbit className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Server":
      return <Server className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "Database":
      return <Database className={className} />;
    case "Bot":
      return <Bot className={className} />;
    case "Network":
      return <Network className={className} />;
    case "GitBranch":
      return <GitBranch className={className} />;
    case "GitPullRequest":
      return <GitPullRequest className={className} />;
    case "Terminal":
    default:
      return <Terminal className={className} />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>("all");
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");

  const filteredSkills =
    selectedCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  const handleSelectRelated = (relatedId: string) => {
    const found = SKILLS_DATA.find((s) => s.id === relatedId);
    if (found) {
      setActiveSkill(found);
    }
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28 overflow-hidden bg-background-midnight scroll-mt-16">
      {/* Background Holographic Lighting */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-1/4 left-1/4 pointer-events-none opacity-30"
      />
      <AmbientGlow
        color="cyan"
        size="md"
        intensity="subtle"
        className="bottom-1/3 right-1/4 pointer-events-none opacity-25"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              eyebrow="03 // INTERACTIVE 3D SKILLS UNIVERSE"
              title="Spatial Technology"
              highlight="Ecosystem"
              description="Explore my technical repertoire mapped as an interconnected 3D cosmic galaxy. Click any node to inspect architectural capabilities and related systems."
            />
          </motion.div>

          {/* View Mode Switcher Pill */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-background-navy/80 border border-accent-cyan/30 backdrop-blur-md self-start md:self-auto shadow-holo-card">
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
                viewMode === "3d"
                  ? "bg-accent-cyan text-background-midnight shadow-[0_0_12px_#00FF88]"
                  : "text-typography-secondary hover:text-white"
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>3D UNIVERSE</span>
            </button>
            <button
              onClick={() => setViewMode("2d")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
                viewMode === "2d"
                  ? "bg-accent-cyan text-background-midnight shadow-[0_0_12px_#00FF88]"
                  : "text-typography-secondary hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>2D MATRIX</span>
            </button>
          </div>
        </div>

        {/* Category Filter Navigation Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none font-mono text-xs">
          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 border ${
                  isSelected
                    ? "bg-accent-cyan/15 border-accent-cyan text-accent-cyan shadow-[0_0_12px_rgba(0,255,136,0.3)] font-bold"
                    : "bg-background-navy/40 border-white/10 text-typography-secondary hover:text-white hover:border-white/20"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            PRIMARY 3D SKILLS UNIVERSE VIEW
           ========================================================================= */}
        {viewMode === "3d" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 3D Canvas Container */}
            <div className={`${activeSkill ? "lg:col-span-8" : "lg:col-span-12"} transition-all duration-500`}>
              <DynamicSkillsUniverse3D
                activeSkillId={activeSkill ? activeSkill.id : null}
                onSelectSkill={(skill) => setActiveSkill(skill)}
                selectedCategory={selectedCategory}
              />
            </div>

            {/* Docked Inspector Card when node is clicked */}
            {activeSkill && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-4"
              >
                <GlassPanel
                  variant="glow"
                  corners
                  className="p-6 space-y-6 bg-[#030708]/95 border-accent-cyan/45 shadow-[0_0_30px_rgba(0,255,136,0.2)]"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-accent-cyan/20 pb-3">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <div className="p-1.5 rounded-lg bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                        {getTechIcon(activeSkill.iconName, "w-4 h-4")}
                      </div>
                      <div>
                        <span className="text-white font-bold block">{activeSkill.name}</span>
                        <span className="text-typography-muted text-[10px]">
                          {activeSkill.categoryLabel.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveSkill(null)}
                      className="p-1.5 rounded-md text-typography-muted hover:text-white hover:bg-white/10 transition-colors"
                      aria-label="Close inspector"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-accent-cyan font-semibold">
                      {activeSkill.badge}
                    </p>
                    <p className="font-sans text-xs text-typography-secondary leading-relaxed">
                      {activeSkill.fullDescription}
                    </p>
                  </div>

                  {/* Capabilities List */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-typography-muted block uppercase tracking-wider">
                      CAPABILITY VECTORS
                    </span>
                    <div className="space-y-1.5">
                      {activeSkill.capabilities.map((cap, i) => (
                        <div
                          key={i}
                          className="p-2 rounded bg-background-navy/50 border border-white/5 flex items-start gap-2 font-mono text-[11px] text-typography-secondary"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Related Technologies (Clickable to travel in 3D!) */}
                  <div className="space-y-2 pt-2 border-t border-accent-cyan/15">
                    <span className="font-mono text-[10px] text-typography-muted block uppercase tracking-wider">
                      CONNECTED CONSTELLATIONS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSkill.relatedSkills.map((relId) => {
                        const rel = SKILLS_DATA.find((s) => s.id === relId);
                        if (!rel) return null;
                        return (
                          <button
                            key={relId}
                            onClick={() => handleSelectRelated(relId)}
                            className="px-2.5 py-1 rounded bg-background-navy/80 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan hover:text-background-midnight transition-all font-mono text-[10px] font-semibold flex items-center gap-1 shadow-sm"
                          >
                            <span>{rel.name}</span>
                            <ArrowRight className="w-2.5 h-2.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </GlassPanel>
              </motion.div>
            )}
          </div>
        ) : (
          /* =========================================================================
              RESPONSIVE 2D MATRIX GRID FALLBACK / ALTERNATIVE
             ========================================================================= */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <GlassPanel
                key={skill.id}
                variant="default"
                corners
                interactive
                onClick={() => setActiveSkill(skill)}
                className="p-5 flex flex-col justify-between space-y-4 border-accent-cyan/20 hover:border-accent-cyan/60"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-accent-cyan/15 pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
                        {getTechIcon(skill.iconName, "w-4 h-4")}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-white text-sm">
                          {skill.name}
                        </h4>
                        <span className="font-mono text-[10px] text-typography-muted">
                          {skill.categoryLabel}
                        </span>
                      </div>
                    </div>
                    <Badge variant="cyan" className="text-[10px]">
                      {skill.badge}
                    </Badge>
                  </div>

                  <p className="font-sans text-xs text-typography-secondary line-clamp-2 leading-relaxed">
                    {skill.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-typography-muted">
                  <span>{skill.capabilities.length} Capabilities</span>
                  <span className="text-accent-cyan flex items-center gap-1 font-bold">
                    Inspect <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </GlassPanel>
            ))}
          </div>
        )}
      </div>

      {/* Global Modal View for 2D Mode or Deep Dive */}
      <AnimatePresence>
        {activeSkill && viewMode === "2d" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSkill(null)}
              className="fixed inset-0 bg-[#030708]/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl z-10"
            >
              <GlassPanel
                variant="glow"
                corners
                className="p-6 sm:p-8 space-y-6 bg-[#030708]/95 border-accent-cyan/50 shadow-[0_0_35px_rgba(0,255,136,0.3)]"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-accent-cyan/20 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40">
                      {getTechIcon(activeSkill.iconName, "w-5 h-5")}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-lg">
                        {activeSkill.name}
                      </h3>
                      <MonoLabel variant="cyan" size="xs">
                        {activeSkill.categoryLabel.toUpperCase()} {"//"} {activeSkill.badge}
                      </MonoLabel>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveSkill(null)}
                    className="p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-typography-secondary leading-relaxed">
                  {activeSkill.fullDescription}
                </p>

                {/* Capabilities */}
                <div className="space-y-2">
                  <span className="font-mono text-xs text-white font-bold block">
                    Core Capabilities
                  </span>
                  <div className="space-y-2">
                    {activeSkill.capabilities.map((cap, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-background-navy/50 border border-white/5 flex items-start gap-2 font-mono text-xs text-typography-secondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan flex-shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Technologies */}
                <div className="space-y-2 pt-2 border-t border-accent-cyan/15">
                  <span className="font-mono text-xs text-typography-muted block">
                    Connected Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeSkill.relatedSkills.map((relId) => {
                      const rel = SKILLS_DATA.find((s) => s.id === relId);
                      if (!rel) return null;
                      return (
                        <button
                          key={relId}
                          onClick={() => handleSelectRelated(relId)}
                          className="px-3 py-1 rounded-md bg-background-navy/80 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan hover:text-background-midnight transition-all font-mono text-xs font-semibold flex items-center gap-1.5"
                        >
                          <span>{rel.name}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
