import { Header } from "@/components/common/Header";
import { HeroPreview } from "@/sections/HeroPreview";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroPreview />
      </main>
      <footer className="border-t border-accent-cyan/15 bg-background-midnight/90 py-6 text-center text-xs font-mono text-typography-muted">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>HOLOGRAPHIC DIGITAL WORKSPACE // ARCHITECTURE FOUNDATION</span>
          <span className="text-typography-secondary">
            EST. 2026 • AKSHATH CH • NEXT.JS 15 • THREE.JS • TAILWIND
          </span>
        </div>
      </footer>
    </div>
  );
}

