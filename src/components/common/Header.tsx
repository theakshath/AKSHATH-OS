"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, Shield, Menu, X, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { HoloButton } from "@/components/ui/HoloButton";

const NAV_ITEMS = [
  { label: "Overview", href: "/#overview" },
  { label: "Design System", href: "/design-system" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Systems", href: "/#systems" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent-cyan/15 bg-background-midnight/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-background-navy/80 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/70 group-hover:shadow-holo-cyan transition-all">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-white text-base">
                AKSHATH<span className="text-accent-cyan">.DEV</span>
              </span>
              <Badge variant="cyan" pulse className="hidden sm:inline-flex">
                v1.0.0
              </Badge>
            </div>
            <span className="font-mono text-[10px] text-typography-muted uppercase tracking-widest">
              Holographic Dev Workspace
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-sans font-medium text-typography-secondary hover:text-white transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:right-0 hover:after:h-[2px] hover:after:bg-accent-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-navy/30 border border-white/5 text-xs font-mono text-typography-secondary">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>RENDER_ENGINE: 3D_ONLINE</span>
          </div>
          <HoloButton variant="outline" size="sm" icon={<Terminal className="w-3.5 h-3.5" />}>
            Terminal
          </HoloButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/50"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-accent-cyan/20 bg-background-midnight/95 backdrop-blur-2xl px-4 py-4 space-y-3">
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
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <HoloButton variant="primary" size="sm" className="w-full">
              Deploy Holo Link
            </HoloButton>
          </div>
        </div>
      )}
    </header>
  );
}

