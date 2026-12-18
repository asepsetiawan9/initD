import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { WorksSection } from "@/sections/WorksSection";
import { TechMarquee } from "@/components/organisms/TechMarquee";
import { ContactSection } from "@/sections/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      <TechMarquee />
      <ContactSection />
    </main>
  );
}
