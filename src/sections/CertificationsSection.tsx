"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Trophy,
  Filter,
  Sparkles,
  ExternalLink,
  Layers,
  Search,
  CheckCircle2,
  FileBadge,
} from "lucide-react";
import {
  CERTIFICATES_DATA,
  ACHIEVEMENTS_DATA,
  CertificateItem,
  AchievementBadgeItem,
  CERTIFICATION_CATEGORIES,
  CertificationCategory,
} from "@/data/certifications";
import { CertificateCard } from "@/components/vault/CertificateCard";
import { CertificateModal } from "@/components/vault/CertificateModal";
import { BadgeCard } from "@/components/vault/BadgeCard";
import { BadgeModal } from "@/components/vault/BadgeModal";
import { AmbientGlow } from "@/components/ui/HoloEffects";

export function CertificationsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "certifications" | "badges">("all");
  const [selectedCategory, setSelectedCategory] = useState<CertificationCategory>("All");
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [selectedBadge, setSelectedBadge] = useState<AchievementBadgeItem | null>(null);

  // Filtered certificates
  const filteredCertificates = CERTIFICATES_DATA.filter((cert) => {
    if (selectedCategory === "All") return true;
    return cert.category === selectedCategory;
  });

  return (
    <section
      id="vault"
      className="relative py-24 sm:py-32 overflow-hidden bg-background-midnight scroll-mt-16"
    >
      {/* Anchor for #certifications as well */}
      <div id="certifications" className="absolute -top-16" />

      {/* Cyber Ambient Glows */}
      <AmbientGlow
        color="cyan"
        size="lg"
        intensity="subtle"
        className="top-12 left-1/3 -translate-x-1/2 pointer-events-none opacity-30"
      />
      <AmbientGlow
        color="red"
        size="sm"
        intensity="subtle"
        className="top-1/2 right-8 pointer-events-none opacity-20"
      />
      <AmbientGlow
        color="cyan"
        size="md"
        intensity="subtle"
        className="bottom-12 right-1/4 pointer-events-none opacity-25"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* ========================================================
            TOP EYEBROW & SECTION HEADER
           ======================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent-cyan/15 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_#00FF88] animate-pulse" />
            <span className="text-accent-cyan font-bold tracking-wider">
              {"// 05. CERTIFICATIONS & ACHIEVEMENTS VAULT"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-typography-muted">
            <span className="text-white font-medium">SECURITY LEVEL:</span>
            <span className="text-accent-cyan font-semibold">CRYPTOGRAPHIC VERIFIED</span>
            <span className="px-2 py-0.5 rounded-full bg-accent-cyan/15 border border-accent-cyan/30 text-accent-cyan font-mono text-[10px]">
              ● ONLINE VAULT
            </span>
          </div>
        </div>

        {/* Section Heading & Overview */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OFFICIAL CREDENTIALS & RECOGNITION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-none">
              CERTIFICATIONS &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-cyan drop-shadow-[0_0_25px_rgba(0,255,136,0.4)]">
                ACHIEVEMENTS
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-typography-secondary leading-relaxed">
              Verifiable technical milestones, verified credentials, and achievement badges earned across modern frontend engineering, 3D WebGL graphics, and multi-agent AI systems.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 bg-background-navy/60 p-2.5 rounded-2xl border border-accent-cyan/25 backdrop-blur-md font-mono text-xs shrink-0 shadow-holo-card">
            <div className="px-3 py-1.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-center">
              <div className="text-accent-cyan font-bold text-base leading-none">
                {CERTIFICATES_DATA.length}
              </div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">Certificates</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="px-3 py-1.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-center">
              <div className="text-amber-400 font-bold text-base leading-none">
                {ACHIEVEMENTS_DATA.length}
              </div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">Badges</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="px-3 py-1.5 rounded-xl bg-emerald-400/10 border border-emerald-400/30 text-center">
              <div className="text-emerald-400 font-bold text-base leading-none">100%</div>
              <div className="text-[10px] text-typography-muted uppercase mt-0.5">Verified</div>
            </div>
          </div>
        </div>

        {/* ========================================================
            TAB SELECTOR & CATEGORY FILTER
           ======================================================== */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-accent-cyan/15 py-3 font-mono text-xs">
          {/* Main View Tabs */}
          <div className="flex items-center gap-1.5 bg-background-navy/40 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === "all"
                  ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40 font-bold shadow-[0_0_10px_rgba(0,255,136,0.2)]"
                  : "text-typography-muted hover:text-white"
              }`}
            >
              All Items ({CERTIFICATES_DATA.length + ACHIEVEMENTS_DATA.length})
            </button>
            <button
              onClick={() => setActiveTab("certifications")}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "certifications"
                  ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40 font-bold shadow-[0_0_10px_rgba(0,255,136,0.2)]"
                  : "text-typography-muted hover:text-white"
              }`}
            >
              <FileBadge className="w-3.5 h-3.5" />
              <span>Certificates ({CERTIFICATES_DATA.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("badges")}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "badges"
                  ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40 font-bold shadow-[0_0_10px_rgba(0,255,136,0.2)]"
                  : "text-typography-muted hover:text-white"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Badges ({ACHIEVEMENTS_DATA.length})</span>
            </button>
          </div>

          {/* Sub-Category Filter (Active on Certificates or All) */}
          {activeTab !== "badges" && (
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
              <span className="text-typography-muted mr-1 hidden sm:inline-flex items-center gap-1">
                <Filter className="w-3 h-3 text-accent-cyan" />
                Category:
              </span>
              {CERTIFICATION_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2.5 py-1 rounded-md text-[11px] whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? "bg-white/15 text-white border border-accent-cyan/50 font-bold"
                      : "bg-white/5 text-typography-muted hover:text-white border border-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ========================================================
            SECTION A: CERTIFICATIONS VAULT
           ======================================================== */}
        {(activeTab === "all" || activeTab === "certifications") && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase">
                  Section A: Verified Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-typography-muted">
                Showing {filteredCertificates.length} credentials
              </span>
            </div>

            {/* Certificates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  onSelect={(item) => setSelectedCertificate(item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Divider if both are shown */}
        {activeTab === "all" && (
          <div className="relative py-4">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent" />
          </div>
        )}

        {/* ========================================================
            SECTION B: ACHIEVEMENTS & BADGES VAULT
           ======================================================== */}
        {(activeTab === "all" || activeTab === "badges") && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase">
                  Section B: Achievements & Badges
                </h3>
              </div>
              <span className="font-mono text-xs text-typography-muted">
                Showing {ACHIEVEMENTS_DATA.length} honors
              </span>
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACHIEVEMENTS_DATA.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  onSelect={(item) => setSelectedBadge(item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bottom Vault Architecture Banner */}
        <div className="rounded-2xl bg-[#030708]/90 border border-accent-cyan/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3 text-typography-secondary">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold block">
                EXTENSIBLE CREDENTIAL REPOSITORY
              </span>
              <span className="text-typography-muted text-[11px]">
                Pre-configured data structure ready for real certificates via{" "}
                <code className="text-accent-cyan bg-black/60 px-1 py-0.5 rounded">
                  src/data/certifications.ts
                </code>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-typography-muted text-[11px]">
              VERIFIED GROUND TRUTH {"//"} NO INVENTED CREDENTIALS
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Certificate Preview & Zoom Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {/* Interactive Badge Details Modal */}
      <BadgeModal
        badge={selectedBadge}
        onClose={() => setSelectedBadge(null)}
      />
    </section>
  );
}
