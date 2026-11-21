"use client";

import React, { useState } from "react";
import {
  Rocket,
  Shield,
  Sparkles,
  ArrowRight,
  Send,
  MessageSquare,
  Lock,
  Layers,
} from "lucide-react";
import { COLLABORATION_CATEGORIES } from "@/data/collaboration";
import { CollaborationCategory } from "@/types/collaboration";
import { CollaborationCard } from "@/components/collaboration/CollaborationCard";
import { CollaborationModal } from "@/components/collaboration/CollaborationModal";
import { AdminConsoleModal } from "@/components/collaboration/AdminConsoleModal";

export function CollaborationSection() {
  const [selectedCategory, setSelectedCategory] = useState<CollaborationCategory | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const handleCardClick = (cat: CollaborationCategory) => {
    setSelectedCategory(cat);
    setIsModalOpen(true);
  };

  const handleOpenGeneralForm = () => {
    setSelectedCategory(COLLABORATION_CATEGORIES[0]);
    setIsModalOpen(true);
  };

  const filteredCategories = COLLABORATION_CATEGORIES.filter((c) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "builds") return c.id === "start-project" || c.id === "freelance";
    if (activeFilter === "squads") return c.id === "find-teammate" || c.id === "hackathon";
    if (activeFilter === "community") return c.id === "open-source" || c.id === "mentorship";
    return true;
  });

  return (
    <section id="collaboration" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent-cyan/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/35 text-accent-cyan font-mono text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>DISPATCH PROTOCOL {"//"} 07</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          COLLABORATION <span className="text-accent-cyan">HUB</span>
        </h2>

        <p className="font-mono text-xs sm:text-sm text-typography-secondary max-w-2xl mx-auto leading-relaxed">
          Initiate visionary partnerships, form competitive hackathon squads, co-author open-source software, or engage high-impact creative engineering with Akshath CH.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {[
            { id: "all", label: "All Categories (06)" },
            { id: "builds", label: "0-to-1 Builds & Freelance" },
            { id: "squads", label: "Hackathons & Squads" },
            { id: "community", label: "Open Source & Mentorship" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                activeFilter === tab.id
                  ? "bg-accent-cyan text-background-midnight font-bold shadow-[0_0_12px_rgba(66,217,245,0.25)]"
                  : "bg-background-navy/50 text-typography-secondary hover:text-white border border-white/10 hover:border-accent-cyan/30"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {filteredCategories.map((category) => (
          <CollaborationCard
            key={category.id}
            category={category}
            onSelect={handleCardClick}
          />
        ))}
      </div>

      {/* Action Footer Banner */}
      <div className="p-6 rounded-2xl bg-background-navy/40 border border-accent-cyan/25 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 backdrop-blur-md">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h4 className="font-display font-bold text-white text-base">
              Ready to Initiate a Collaboration?
            </h4>
          </div>
          <p className="font-mono text-xs text-typography-muted">
            Direct submission with server-validated rate limits, honeypot protection, and instant telemetry confirmation.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Owner Review Portal Trigger */}
          <button
            onClick={() => setIsAdminOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-background-midnight border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/40 font-mono text-xs transition-all"
            title="Owner Submissions Console"
          >
            <Lock className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Owner Portal</span>
          </button>

          {/* Primary Submit Proposal CTA */}
          <button
            onClick={handleOpenGeneralForm}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 shadow-[0_0_20px_rgba(66,217,245,0.3)] transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Open Proposal Form</span>
          </button>
        </div>
      </div>

      {/* Collaboration Submission Modal */}
      <CollaborationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCategory={selectedCategory}
      />

      {/* Owner Admin Review Modal */}
      <AdminConsoleModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </section>
  );
}
