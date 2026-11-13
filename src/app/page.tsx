import { Header } from "@/components/common/Header";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { SkillsSection } from "@/sections/SkillsSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div id="overview">
          <HeroSection />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <SkillsSection />
        {/* Navigation targets ready for upcoming phases */}
        <div id="projects" className="scroll-mt-20" />
        <div id="contact" className="scroll-mt-20" />
      </main>

      <footer className="border-t border-accent-cyan/15 bg-background-midnight/90 py-6 text-center text-xs font-mono text-typography-muted">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span>AKSHATH CH // HOLOGRAPHIC DIGITAL WORKSPACE</span>
          </div>
          <span className="text-typography-secondary">
            EST. 2026 • CREATIVE FRONTEND DEVELOPER • NEXT.JS 15 • THREE.JS
          </span>
        </div>
      </footer>
    </div>
  );
}
