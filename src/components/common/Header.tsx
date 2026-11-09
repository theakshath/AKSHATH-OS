"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Code, Terminal, Menu, X, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { HoloButton } from "@/components/ui/HoloButton";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent-cyan/15 bg-background-midnight/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Personal Logo with Developer Symbol </> */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-background-navy/80 border border-accent-cyan/35 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/80 group-hover:shadow-holo-cyan transition-all">
            <span className="font-mono text-sm font-bold tracking-tighter">
              &lt;/&gt;
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-white text-base">
                AKSHATH<span className="text-accent-cyan"> CH</span>
              </span>
              <Badge variant="cyan" pulse className="hidden sm:inline-flex">
                v1.0
              </Badge>
            </div>
            <span className="font-mono text-[10px] text-typography-muted uppercase tracking-widest">
              Creative Frontend Dev
            </span>
          </div>
        </Link>

        {/* Centre: Minimal Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-sans font-medium text-typography-secondary hover:text-white transition-colors relative py-1 hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:right-0 hover:after:h-[2px] hover:after:bg-accent-cyan"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/design-system"
            className="text-xs font-mono text-accent-cyan/80 hover:text-accent-cyan transition-colors border border-accent-cyan/25 px-2.5 py-1 rounded-md bg-accent-cyan/5 hover:bg-accent-cyan/10"
          >
            System Lab
          </Link>
        </nav>

        {/* Right: Contact Button & Telemetry */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-navy/30 border border-white/5 text-xs font-mono text-typography-secondary">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-accent-cyan font-semibold">AVAILABLE FOR HIRE</span>
          </div>
          <a href="#contact">
            <HoloButton
              variant="outline"
              size="sm"
              magnetic
              icon={<Terminal className="w-3.5 h-3.5" />}
            >
              Get In Touch
            </HoloButton>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-typography-secondary hover:text-white hover:bg-background-navy/50"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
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
          <Link
            href="/design-system"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-accent-cyan hover:bg-accent-cyan/10"
          >
            System Lab (Design Tokens)
          </Link>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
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
