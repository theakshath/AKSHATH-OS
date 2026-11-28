"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Code, Terminal, Menu, X, ArrowUpRight, Briefcase, FileText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { HoloButton } from "@/components/ui/HoloButton";
import { useRecruiter } from "@/context/RecruiterContext";

const NAV_ITEMS = [
  { label: "Home", href: "#overview" },
  { label: "About", href: "#about" },
  { label: "Academic Journey", href: "#academic" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#vault" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Connection Center", href: "#contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openRecruiter } = useRecruiter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent-cyan/15 bg-background-midnight/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Left: Personal Logo with Developer Symbol </> */}
        <Link href="/" className="flex items-center gap-3 group shrink-0 whitespace-nowrap">
          <div className="w-9 h-9 rounded-lg bg-background-navy/80 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/80 group-hover:shadow-holo-cyan transition-all shrink-0">
            <span className="font-mono text-sm font-bold tracking-tighter">
              &lt;/&gt;
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-white text-base whitespace-nowrap">
                AKSHATH<span className="text-accent-cyan"> CH</span>
              </span>
              <Badge variant="cyan" pulse className="hidden sm:inline-flex">
                v1.0
              </Badge>
            </div>
            <span className="font-mono text-[10px] text-typography-muted uppercase tracking-widest whitespace-nowrap">
              Full-Stack Developer
            </span>
          </div>
        </Link>

        {/* Centre: Floating Glass Pill Navigation Bar with Capitalized Labels */}
        <nav className="hidden xl:flex items-center gap-0.5 px-2 py-1 rounded-full bg-background-navy/60 border border-accent-cyan/25 backdrop-blur-md shadow-holo-card shrink-0">
          <a
            href="#overview"
            className="flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-mono font-medium bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40 shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all whitespace-nowrap"
          >
            <span>Home</span>
          </a>
          <a
            href="#about"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#academic"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Academic
          </a>
          <a
            href="#projects"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Skills
          </a>
          <a
            href="#vault"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Certifications
          </a>
          <a
            href="#hackathons"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Hackathons
          </a>
          <a
            href="#contact"
            className="px-2 py-1 rounded-full text-[11px] font-mono text-typography-secondary hover:text-white hover:bg-white/5 transition-all whitespace-nowrap"
          >
            Connection
          </a>
          <button
            onClick={() => openRecruiter("resume")}
            className="flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-mono text-accent-cyan hover:bg-accent-cyan/15 transition-all whitespace-nowrap"
            title="Resume Center"
          >
            <FileText className="w-3 h-3" />
            <span>Resume</span>
          </button>
        </nav>

        {/* Right: Recruiter Mode Button & Contact Button (Desktop >= xl) */}
        <div className="hidden xl:flex items-center gap-2 shrink-0 whitespace-nowrap">
          {/* Prominent Recruiter Mode Button */}
          <button
            onClick={() => openRecruiter("quick")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/50 text-accent-cyan font-mono text-xs font-semibold shadow-[0_0_15px_rgba(66,217,245,0.2)] hover:shadow-[0_0_20px_rgba(66,217,245,0.35)] transition-all group whitespace-nowrap"
            title="Open Recruiter Mode & 30s Executive Summary"
          >
            <Briefcase className="w-3.5 h-3.5 text-accent-cyan group-hover:scale-110 transition-transform" />
            <span>Recruiter Mode</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </button>

          <div className="hidden 2xl:flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-background-navy/40 border border-amber-500/30 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B] animate-pulse" />
            <span className="text-amber-400 font-semibold tracking-wide text-[11px]">online</span>
          </div>
          <a href="#contact" className="shrink-0">
            <HoloButton
              variant="outline"
              size="sm"
              icon={<Terminal className="w-3.5 h-3.5" />}
            >
              Get In Touch
            </HoloButton>
          </a>
        </div>

        {/* Tablet & Mobile Right Controls (< xl) */}
        <div className="flex xl:hidden items-center gap-2 shrink-0">
          <button
            onClick={() => openRecruiter("quick")}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/50 text-accent-cyan font-mono text-xs font-semibold transition-all whitespace-nowrap"
            title="Open Recruiter Mode"
          >
            <Briefcase className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Recruiter Mode</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-accent-cyan/20 bg-background-midnight/95 backdrop-blur-2xl px-4 py-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-typography-secondary hover:text-white hover:bg-background-navy/50"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/design-system"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-accent-cyan hover:bg-accent-cyan/10"
          >
            System Lab (Design Tokens)
          </Link>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                openRecruiter("quick");
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold"
            >
              <Briefcase className="w-4 h-4" />
              <span>Recruiter Mode &amp; Resume</span>
            </button>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <HoloButton variant="primary" size="sm" className="w-full">
                Get In Touch
              </HoloButton>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
