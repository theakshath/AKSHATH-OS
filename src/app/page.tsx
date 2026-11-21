import { Header } from "@/components/common/Header";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { CertificationsSection } from "@/sections/CertificationsSection";
import { HackathonsSection } from "@/sections/HackathonsSection";
import { CollaborationSection } from "@/sections/CollaborationSection";
import { AIAssistant } from "@/components/assistant/AIAssistant";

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
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <HackathonsSection />
        <CollaborationSection />
        {/* Navigation target for contact links */}
        <div id="contact" className="scroll-mt-20" />
      </main>

      {/* Floating Holographic AI Portfolio Assistant */}
      <AIAssistant />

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
