import { HeroSection } from "@/sections/HeroSection";
import { MissionSection } from "@/sections/MissionSection";
import { ProblemSection } from "@/sections/ProblemSection";
import { SolutionSection } from "@/sections/SolutionSection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { WhyUsSection } from "@/sections/WhyUsSection";
import { VisionSection } from "@/sections/VisionSection";
import { RoadmapSection } from "@/sections/RoadmapSection";
import { StatsSection } from "@/sections/StatsSection";
import { FaqSection } from "@/sections/FaqSection";
import { ContactSection } from "@/sections/ContactSection";
import { siteConfig } from "@/lib/content";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <a href="#top" className="text-lg font-semibold tracking-[0.25em] text-slate-950">
            {siteConfig.brand}
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            {siteConfig.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-slate-950">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-white"
          >
            <Mail size={14} />
            Contact
          </a>
        </div>
      </header>

      <div id="top">
        <HeroSection />
      </div>
      <MissionSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <WhyUsSection />
      <VisionSection />
      <RoadmapSection />
      <StatsSection />
      <FaqSection />
      <ContactSection />

      <footer className="border-t border-slate-200 bg-slate-950 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="text-lg font-semibold text-white">{siteConfig.brand}</p>
            <p className="mt-1 max-w-xl text-slate-400">{siteConfig.description}</p>
          </div>
          <a href="#top" className="inline-flex items-center gap-2 font-medium text-slate-300 transition hover:text-white">
            Retour en haut <ArrowUpRight size={16} />
          </a>
        </div>
      </footer>
    </main>
  );
}
