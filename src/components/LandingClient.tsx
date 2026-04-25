"use client";

import { Hero } from "@/components/Hero";
import {
  AboutSection,
  CompanyInformationSection,
  FloatingParticles,
  Footer,
  ShowcaseSection,
  SolutionsSection,
  TopNav,
} from "@/components/Sections";

export function LandingClient() {
  return (
    <div className="relative min-h-full bg-white text-foreground">
      <FloatingParticles />
      <TopNav />

      <main>
        <Hero />
        <CompanyInformationSection />
        <SolutionsSection />
        <ShowcaseSection />
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
