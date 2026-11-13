"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  FileCode,
  Braces,
  Atom,
  Zap,
  Wind,
  MonitorSmartphone,
  Sparkles,
  Film,
  Activity,
  Box,
  Server,
  Network,
  Flame,
  Database,
  GitBranch,
  GitFork,
  Terminal,
  X,
  CheckCircle2,
  Cpu,
  Layers,
  ChevronRight,
  Info,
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
import { SKILLS_DATA, SKILL_CATEGORIES, SkillItem } from "@/data/skills";

// Helper to map icon names to Lucide icons
function getTechIcon(name: string, className = "w-5 h-5") {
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
    case "Wind":
      return <Wind className={className} />;
    case "MonitorSmartphone":
      return <MonitorSmartphone className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Film":
      return <Film className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Box":
      return <Box className={className} />;
    case "Server":
      return <Server className={className} />;
    case "Network":
      return <Network className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "Database":
      return <Database className={className} />;
    case "GitBranch":
      return <GitBranch className={className} />;
    case "GitFork":
      return <GitFork className={className} />;
    case "Terminal":
    default:
      return <Terminal className={className} />;
  }
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeSkillModal, setActiveSkillModal] = useState<SkillItem | null>(null);

  const filteredSkills =
    selectedCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background ambient lighting */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-1/4 right-10 pointer-events-none"
      />
      <AmbientGlow
        color="red"
        size="sm"
        intensity="subtle"
        className="bottom-1/4 left-10 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="03 // TECHNICAL ARSENAL"
            title="Interactive Technology &"
            highlight="Skills Ecosystem"
            description="Organized into specialized disciplines. Click any module to inspect detailed architecture role and capabilities."
          />
        </motion.div>

        {/* Category Filter Bar */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-background-midnight/90 border border-accent-cyan/20 backdrop-blur-xl shadow-holo-card">
            {SKILL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 select-none whitespace-nowrap ${
                    isSelected
                      ? "text-white font-semibold"
                      : "text-typography-secondary hover:text-white hover:bg-white/5"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="skillCategoryPill"
                      className="absolute inset-0 rounded-xl bg-background-navy/90 border border-accent-cyan/50 shadow-holo-cyan -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="flex items-center gap-1.5">
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_6px_#42D9F5]" />
                    )}
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Holographic Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <GlassPanel
                  variant="default"
                  corners
                  interactive
                  onClick={() => setActiveSkillModal(skill)}
                  className="p-6 flex flex-col justify-between h-full group relative cursor-pointer hover:border-accent-cyan/60"
                >
                  <div className="space-y-4">
                    {/* Top Row: Icon, Category & Badge */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-xl bg-background-navy/70 border flex items-center justify-center transition-all duration-300 ${
                          skill.accent === "red"
                            ? "border-accent-red/35 text-accent-red group-hover:border-accent-red/70 group-hover:shadow-holo-red"
                            : "border-accent-cyan/25 text-accent-cyan group-hover:border-accent-cyan/70 group-hover:shadow-holo-cyan"
                        }`}
                      >
                        {getTechIcon(skill.iconName, "w-5 h-5")}
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge
                          variant={skill.accent === "red" ? "red" : "cyan"}
                          className="text-[10px]"
                        >
                          {skill.badge}
                        </Badge>
                      </div>
                    </div>

                    {/* Skill Title & Category */}
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-semibold text-white text-lg group-hover:text-accent-cyan transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-xs font-mono text-typography-muted group-hover:text-accent-cyan transition-colors">
                          [INSPECT]
                        </span>
                      </div>
                      <span className="font-mono text-xs text-typography-muted">
                        {"//"} {skill.categoryLabel}
                      </span>
                    </div>

                    {/* Short Description Revealed on Hover / Active State */}
                    <p className="font-sans text-xs text-typography-secondary leading-relaxed line-clamp-2 group-hover:text-white transition-colors">
                      {skill.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-4 mt-4 border-t border-accent-cyan/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-typography-muted text-[11px]">
                      MODULAR_INFO
                    </span>
                    <span className="inline-flex items-center gap-1 text-accent-cyan group-hover:translate-x-1 transition-transform">
                      <span>View Specs</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Telemetry Summary Footer */}
        <GlassPanel variant="subtle" className="p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <Cpu className="w-4 h-4 text-accent-cyan" />
            <span className="text-typography-secondary">
              TOTAL MODULES ACTIVE: <span className="text-white font-bold">{SKILLS_DATA.length} TECHNOLOGIES</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-typography-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-cyan" />
              <span>CORE ARCHITECTURE</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-red" />
              <span>SPECIALIZED 3D & CLOUD</span>
            </span>
          </div>
        </GlassPanel>
      </div>

      {/* Interactive Modal Information Panel */}
      <AnimatePresence>
        {activeSkillModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSkillModal(null)}
              className="fixed inset-0 bg-background-midnight/80 backdrop-blur-md"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-xl z-10"
            >
              <GlassPanel
                variant="glow"
                corners
                className="p-6 sm:p-8 space-y-6 bg-background-midnight/95 border-accent-cyan/50 shadow-holo-card-hover"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between border-b border-accent-cyan/15 pb-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl bg-background-navy/80 border flex items-center justify-center shadow-holo-cyan ${
                        activeSkillModal.accent === "red"
                          ? "border-accent-red/50 text-accent-red shadow-holo-red"
                          : "border-accent-cyan/50 text-accent-cyan"
                      }`}
                    >
                      {getTechIcon(activeSkillModal.iconName, "w-6 h-6")}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <HoloHeading as="h3" size="md">
                          {activeSkillModal.name}
                        </HoloHeading>
                        <Badge
                          variant={activeSkillModal.accent === "red" ? "red" : "cyan"}
                        >
                          {activeSkillModal.badge}
                        </Badge>
                      </div>
                      <MonoLabel variant="silver" size="xs">
                        CATEGORY: {activeSkillModal.categoryLabel.toUpperCase()}
                      </MonoLabel>
                    </div>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => setActiveSkillModal(null)}
                    className="p-1.5 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/60 transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Full In-Depth Technical Description */}
                <div className="space-y-2">
                  <MonoLabel variant="muted" size="xs">
                    TECHNICAL CONTEXT & ROLE
                  </MonoLabel>
                  <BodyText variant="primary" size="md">
                    {activeSkillModal.fullDescription}
                  </BodyText>
                </div>

                {/* Key Capabilities */}
                <div className="space-y-3 pt-2 border-t border-accent-cyan/10">
                  <MonoLabel variant="muted" size="xs">
                    KEY CAPABILITIES
                  </MonoLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSkillModal.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="p-2.5 rounded-lg bg-background-navy/40 border border-white/5 flex items-center gap-2 text-xs font-mono text-white"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-cyan flex-shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practical Application */}
                {activeSkillModal.roleInPortfolio && (
                  <div className="p-3.5 rounded-lg bg-background-midnight/90 border border-accent-cyan/20 space-y-1">
                    <span className="block font-mono text-[10px] text-accent-cyan uppercase tracking-wider">
                      WORKSPACE APPLICATION
                    </span>
                    <p className="font-sans text-xs text-typography-secondary">
                      {activeSkillModal.roleInPortfolio}
                    </p>
                  </div>
                )}

                {/* Modal Footer */}
                <div className="pt-2 border-t border-accent-cyan/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-typography-muted">
                    SYSTEM_TELEMETRY // VERIFIED
                  </span>
                  <HoloButton
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveSkillModal(null)}
                  >
                    Close Inspector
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

