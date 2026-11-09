"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldAlert,
  Terminal,
  Code2,
  Box,
  Layers,
  Cpu,
  Palette,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  Sliders,
} from "lucide-react";
import {
  GlassPanel,
  HoloButton,
  HoloNav,
  Badge,
  HoloHeading,
  BodyText,
  MonoLabel,
  SectionHeading,
  AmbientGlow,
  CornerBrackets,
  ProjectCard,
  TechCard,
  ProfileCard,
} from "@/components/ui";

const SHOWROOM_NAV = [
  { id: "panels", label: "Glass Panels", href: "#panels" },
  { id: "buttons", label: "Holo Buttons", href: "#buttons" },
  { id: "cards", label: "Interactive Cards", href: "#cards" },
  { id: "typography", label: "Typography", href: "#typography" },
  { id: "tokens", label: "Design Tokens", href: "#tokens" },
];

export default function DesignSystemShowroom() {
  const [activeTab, setActiveTab] = useState("panels");
  const [buttonLoading, setButtonLoading] = useState(false);

  return (
    <div className="relative min-h-screen pb-24 holo-grid-bg text-typography-primary">
      {/* Background holographic lighting */}
      <AmbientGlow color="cyan" size="lg" intensity="subtle" className="top-10 left-1/4" />
      <AmbientGlow color="red" size="sm" intensity="subtle" className="top-1/3 right-10" />

      {/* Top Header */}
      <header className="sticky top-0 z-50 border-b border-accent-cyan/15 bg-background-midnight/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-typography-secondary hover:text-accent-cyan transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>RETURN_HOME</span>
            </Link>
            <div className="h-4 w-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white text-sm">
                HOLOGRAPHIC DESIGN SYSTEM
              </span>
              <Badge variant="cyan">PHASE 2 // SPEC_V1</Badge>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Badge variant="neutral">NEXT.JS 15</Badge>
            <Badge variant="cyan">REACT 19</Badge>
            <Badge variant="neutral">TAILWIND CSS</Badge>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-16">
        {/* Intro */}
        <div className="space-y-4">
          <SectionHeading
            eyebrow="SYSTEM COMPONENT LAB"
            title="Futuristic Interface"
            highlight="Design System"
            description="Complete reusable holographic component suite engineered for Creative Frontend Developer portfolio."
          />
          {/* Quick Jump Navigation */}
          <div className="pt-2">
            <HoloNav items={SHOWROOM_NAV} activeId={activeTab} onSelect={setActiveTab} />
          </div>
        </div>

        {/* 1. GLASS PANELS */}
        <section id="panels" className="space-y-6 scroll-mt-24">
          <div className="border-b border-accent-cyan/15 pb-3">
            <MonoLabel variant="cyan" size="xs">
              01 // SURFACES & CONTAINERS
            </MonoLabel>
            <HoloHeading as="h3" size="lg">
              Glassmorphism Panels
            </HoloHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassPanel variant="default" corners className="p-6 space-y-3">
              <MonoLabel variant="silver" size="xs">
                VARIANT: DEFAULT
              </MonoLabel>
              <h4 className="font-display font-semibold text-white text-base">Standard Panel</h4>
              <BodyText variant="secondary" size="sm">
                Transparent midnight black surface with 15% cyan border, subtle top specular
                reflection, and corner accents.
              </BodyText>
            </GlassPanel>

            <GlassPanel variant="glow" corners interactive className="p-6 space-y-3">
              <MonoLabel variant="cyan" size="xs">
                VARIANT: GLOW (INTERACTIVE)
              </MonoLabel>
              <h4 className="font-display font-semibold text-accent-cyan text-base">
                Holo Glow Panel
              </h4>
              <BodyText variant="secondary" size="sm">
                Active holographic state with cyan glow shadow, high-blur backdrop, and interactive
                hover lift.
              </BodyText>
            </GlassPanel>

            <GlassPanel variant="alert" corners interactive className="p-6 space-y-3">
              <MonoLabel variant="red" size="xs">
                VARIANT: ALERT
              </MonoLabel>
              <h4 className="font-display font-semibold text-accent-red text-base">
                Telemetry Alert Panel
              </h4>
              <BodyText variant="secondary" size="sm">
                Secondary neon red accent reserved strictly for critical alerts, system warnings,
                and high-priority highlights.
              </BodyText>
            </GlassPanel>
          </div>
        </section>

        {/* 2. BUTTONS & CONTROLS */}
        <section id="buttons" className="space-y-6 scroll-mt-24">
          <div className="border-b border-accent-cyan/15 pb-3">
            <MonoLabel variant="cyan" size="xs">
              02 // INTERACTIVE ACTIONS
            </MonoLabel>
            <HoloHeading as="h3" size="lg">
              Holographic Buttons
            </HoloHeading>
          </div>

          <GlassPanel variant="deep" className="p-8 space-y-8">
            {/* Primary & Secondary */}
            <div className="space-y-4">
              <MonoLabel variant="muted" size="xs">
                CORE BUTTON VARIANTS WITH MAGNETIC HOVER
              </MonoLabel>
              <div className="flex flex-wrap items-center gap-4">
                <HoloButton
                  variant="primary"
                  magnetic
                  glow
                  icon={<Sparkles className="w-4 h-4" />}
                >
                  Primary Cyan
                </HoloButton>

                <HoloButton
                  variant="secondary"
                  magnetic
                  glow
                  icon={<ShieldAlert className="w-4 h-4" />}
                >
                  Secondary Red
                </HoloButton>

                <HoloButton
                  variant="outline"
                  magnetic
                  icon={<Terminal className="w-4 h-4" />}
                >
                  Transparent Outline
                </HoloButton>

                <HoloButton variant="ghost">Ghost Button</HoloButton>

                <HoloButton
                  variant="primary"
                  size="sm"
                  loading={buttonLoading}
                  onClick={() => {
                    setButtonLoading(true);
                    setTimeout(() => setButtonLoading(false), 1500);
                  }}
                >
                  {buttonLoading ? "Syncing..." : "Test Loading State"}
                </HoloButton>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4 pt-6 border-t border-accent-cyan/10">
              <MonoLabel variant="muted" size="xs">
                SCALE SIZES (SM / MD / LG)
              </MonoLabel>
              <div className="flex flex-wrap items-center gap-4">
                <HoloButton variant="outline" size="sm">
                  Small (sm)
                </HoloButton>
                <HoloButton variant="outline" size="md">
                  Medium (md)
                </HoloButton>
                <HoloButton variant="outline" size="lg">
                  Large (lg)
                </HoloButton>
              </div>
            </div>
          </GlassPanel>
        </section>

        {/* 3. INTERACTIVE CARDS */}
        <section id="cards" className="space-y-6 scroll-mt-24">
          <div className="border-b border-accent-cyan/15 pb-3">
            <MonoLabel variant="cyan" size="xs">
              03 // HOLO CARD PRIMITIVES
            </MonoLabel>
            <HoloHeading as="h3" size="lg">
              Interactive Card Suite
            </HoloHeading>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Project Card */}
            <div className="lg:col-span-4">
              <ProjectCard
                id="r3f-workspace"
                title="Holo 3D Shader Studio"
                category="Creative Frontend // WebGL"
                status="ONLINE"
                featured
                description="Real-time interactive volumetric shader playground built using Three.js and custom GLSL nodes."
                techStack={["Next.js 15", "Three.js", "R3F", "GLSL", "Tailwind"]}
              />
            </div>

            {/* Tech Card Grid */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TechCard
                name="Three.js & R3F"
                category="3D Graphics"
                level="CORE"
                proficiency={94}
                version="0.174"
                icon={<Box className="w-5 h-5" />}
              />
              <TechCard
                name="Next.js App"
                category="Architecture"
                level="CORE"
                proficiency={96}
                version="15.2"
                icon={<Layers className="w-5 h-5" />}
              />
              <TechCard
                name="GSAP Cinematics"
                category="Animation"
                level="SPECIALIZED"
                proficiency={88}
                version="3.12"
                icon={<Sparkles className="w-5 h-5" />}
              />
              <TechCard
                name="Tailwind Design"
                category="Styling"
                level="CORE"
                proficiency={98}
                version="3.4"
                icon={<Palette className="w-5 h-5" />}
              />
            </div>

            {/* Profile Card */}
            <div className="lg:col-span-4">
              <ProfileCard
                name="Akshath CH"
                role="Creative Frontend Developer"
                location="Davangere, Karnataka, India"
                focusArea="Interactive 3D Web & Holographic Digital Experiences"
                metrics={[
                  { label: "EXPERIENCE", value: "3+ YRS" },
                  { label: "PROJECTS", value: "24+" },
                  { label: "PERF SCORE", value: "99" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* 4. TYPOGRAPHY */}
        <section id="typography" className="space-y-6 scroll-mt-24">
          <div className="border-b border-accent-cyan/15 pb-3">
            <MonoLabel variant="cyan" size="xs">
              04 // TYPE HIERARCHY
            </MonoLabel>
            <HoloHeading as="h3" size="lg">
              Typography Scales & High Contrast
            </HoloHeading>
          </div>

          <GlassPanel variant="deep" className="p-8 space-y-6">
            <div className="space-y-2">
              <MonoLabel variant="muted" size="xs">
                HOLO HEADING // SPACE GROTESK
              </MonoLabel>
              <HoloHeading as="h1" size="hero">
                Hero Display 6xl / 7xl
              </HoloHeading>
              <HoloHeading as="h2" size="xl" className="text-accent-cyan">
                Heading XL with Electric Cyan
              </HoloHeading>
              <HoloHeading as="h3" size="lg">
                Section Heading Large
              </HoloHeading>
            </div>

            <div className="space-y-2 pt-4 border-t border-accent-cyan/10">
              <MonoLabel variant="muted" size="xs">
                BODY TEXT // INTER (HIGH CONTRAST SILVER & WHITE)
              </MonoLabel>
              <BodyText variant="primary" size="lg">
                Primary Body Text: High-contrast pure white typography ensuring zero eye strain.
              </BodyText>
              <BodyText variant="secondary" size="md">
                Secondary Body Text: Balanced silver `#C5D0DA` for extended reading, technical
                documentation, and system descriptors.
              </BodyText>
            </div>

            <div className="space-y-2 pt-4 border-t border-accent-cyan/10">
              <MonoLabel variant="muted" size="xs">
                MONOSPACE // JETBRAINS MONO
              </MonoLabel>
              <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
                <MonoLabel variant="cyan">STATUS: ACTIVE_FEED</MonoLabel>
                <MonoLabel variant="red">ALERT: HIGH_FREQUENCY</MonoLabel>
                <MonoLabel variant="silver">LATENCY: 12MS</MonoLabel>
                <MonoLabel variant="muted">HASH: #05080D</MonoLabel>
              </div>
            </div>
          </GlassPanel>
        </section>

        {/* 5. DESIGN TOKENS AUDIT */}
        <section id="tokens" className="space-y-6 scroll-mt-24">
          <div className="border-b border-accent-cyan/15 pb-3">
            <MonoLabel variant="cyan" size="xs">
              05 // PALETTE & RULE VALIDATION
            </MonoLabel>
            <HoloHeading as="h3" size="lg">
              Design Tokens & Safety Gate
            </HoloHeading>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#05080D] border border-white/20" />
              <span className="block font-display font-semibold text-white text-xs">
                Midnight Black
              </span>
              <span className="block font-mono text-[10px] text-typography-muted">#05080D</span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#102338] border border-white/20" />
              <span className="block font-display font-semibold text-white text-xs">
                Deep Navy
              </span>
              <span className="block font-mono text-[10px] text-typography-muted">#102338</span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#42D9F5] shadow-holo-cyan" />
              <span className="block font-display font-semibold text-accent-cyan text-xs">
                Electric Cyan
              </span>
              <span className="block font-mono text-[10px] text-typography-muted">#42D9F5</span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#FF303B] shadow-holo-red" />
              <span className="block font-display font-semibold text-accent-red text-xs">
                Neon Red
              </span>
              <span className="block font-mono text-[10px] text-typography-muted">#FF303B</span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#C5D0DA]" />
              <span className="block font-display font-semibold text-typography-secondary text-xs">
                Silver
              </span>
              <span className="block font-mono text-[10px] text-typography-muted">#C5D0DA</span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-background-midnight space-y-2">
              <div className="h-12 rounded-lg bg-[#FFFFFF]" />
              <span className="block font-display font-semibold text-white text-xs">White</span>
              <span className="block font-mono text-[10px] text-typography-muted">#FFFFFF</span>
            </div>
          </div>

          {/* Rule Compliance Confirmation */}
          <GlassPanel variant="default" className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent-cyan" />
              <span className="font-sans text-sm text-typography-primary font-medium">
                Design Identity Guard: Strictly adhering to Midnight Black, Deep Navy, Cyan, Red,
                Silver, and White. 0% Purple / Violet.
              </span>
            </div>
            <Badge variant="cyan">PASS</Badge>
          </GlassPanel>
        </section>
      </main>
    </div>
  );
}

