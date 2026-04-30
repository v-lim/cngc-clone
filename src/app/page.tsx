import { AboutBrief } from "@/components/AboutBrief";
import { ConstructionPlanning } from "@/components/ConstructionPlanning";
import { DevelopmentTimeline } from "@/components/DevelopmentTimeline";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { HeroSection } from "@/components/HeroSection";
import { ServiceCardsStrip } from "@/components/ServiceCardsStrip";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="flex flex-col">
        <HeroSection />
        <AboutBrief />
        <ConstructionPlanning />
        <ServicesSection />
        <ServiceCardsStrip />
        <DevelopmentTimeline />
      </main>
      <SiteFooter />
      <FloatingWidgets />
    </>
  );
}
