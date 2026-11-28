"use client";

import React from "react";
import { Terminal, Shield, Sparkles } from "lucide-react";
import { ContactMethodsCard } from "@/components/contact/ContactMethodsCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT_CONFIG } from "@/data/contact";

export function ContactConsole() {
  return (
    <div className="relative rounded-3xl bg-background-midnight/90 border border-accent-cyan/35 shadow-[0_0_60px_rgba(66,217,245,0.12)] backdrop-blur-2xl overflow-hidden">
      {/* Top Ambient Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

      {/* Console Top Header HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-background-navy/80 border-b border-accent-cyan/25 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_15px_rgba(66,217,245,0.25)]">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white text-base sm:text-lg tracking-wide">
                AKSHATH.OS // COMMUNICATIONS CONSOLE
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                ACTIVE RELAY
              </span>
            </div>
            <p className="font-mono text-[11px] text-typography-muted">
              Direct telemetry &amp; message transmission portal to Akshath CH
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-typography-muted">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{CONTACT_CONFIG.channelSignal}</span>
        </div>
      </div>

      {/* Main Grid: Methods on Left, Dispatch Form on Right */}
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Channels & Telemetry (5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-bold">
            <Sparkles className="w-4 h-4" />
            <span>Direct Channels &amp; Verified Profiles</span>
          </div>
          <ContactMethodsCard />
        </div>

        {/* Right: Interactive Message Terminal (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs uppercase tracking-wider font-bold">
            <Shield className="w-4 h-4" />
            <span>Secure Message Terminal</span>
          </div>
          <ContactForm />
        </div>
      </div>

      {/* Console Bottom Bar */}
      <div className="px-4 sm:px-6 py-3 bg-background-navy/90 border-t border-accent-cyan/20 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono text-typography-muted">
        <div>
          <span>AKSHATH CH // DAVANGERE, KARNATAKA, INDIA</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 break-all">
          <a
            href="mailto:akshathchdev876@zohomail.in"
            className="hover:text-accent-cyan transition-colors"
          >
            EMAIL: akshathchdev876@zohomail.in
          </a>
          <span className="hidden sm:inline">•</span>
          <span>GITHUB: github.com/akshath</span>
        </div>
      </div>
    </div>
  );
}
