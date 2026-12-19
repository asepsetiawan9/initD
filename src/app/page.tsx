import type { ReactNode } from "react";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { ProcurementSection } from "@/sections/ProcurementSection";
import { WorksSection } from "@/sections/WorksSection";
import { ClientsSection } from "@/sections/ClientsSection";
import { TechMarquee } from "@/components/organisms/TechMarquee";
import { ContactSection } from "@/sections/ContactSection";
import { getSiteData, getTechEcosystem } from "@/services/api/site";
import { getServicesCatalog } from "@/services/api/services";
import { getProcurementData } from "@/services/api/procurement";
import { getProjectCategories, getProjects } from "@/services/api/projects";
import { getClients } from "@/services/api/clients";
import { getLeadTypes } from "@/services/api/leads";
import type { PageSectionView } from "@/types";

const FALLBACK_SECTIONS: PageSectionView[] = [
  "hero",
  "about",
  "services",
  "procurement",
  "works",
  "clients",
  "contact",
].map((key, idx) => ({
  key,
  order: idx + 1,
  eyebrow: "",
  heading: "",
  subheading: "",
  body: "",
  ctaLabel: "",
  ctaTarget: "",
  extra: null,
}));

export default async function HomePage() {
  const [
    { site, raw },
    tech,
    serviceCatalog,
    procurement,
    projectCategories,
    projects,
    clients,
    leadTypes,
  ] = await Promise.all([
    getSiteData(),
    getTechEcosystem(),
    getServicesCatalog(),
    getProcurementData(),
    getProjectCategories(),
    getProjects(),
    getClients(),
    getLeadTypes(),
  ]);

  const sections =
    raw !== null ? site.pageSections : FALLBACK_SECTIONS;

  let nonHeroCounter = 0;
  let techRendered = false;

  const renderedSections: ReactNode[] = [];

  for (const section of sections) {
    const orderLabel =
      section.key === "hero"
        ? "00"
        : String(++nonHeroCounter).padStart(2, "0");

    switch (section.key) {
      case "hero":
        renderedSections.push(
          <HeroSection
            key="hero"
            shortName={site.shortName}
            fullName={site.fullName}
            heroSubtitle={site.heroSubtitle}
            heroCyclingWords={site.heroCyclingWords}
            primaryCtaLabel={site.heroPrimaryCtaLabel}
            primaryCtaTarget={site.heroPrimaryCtaTarget}
            secondaryCtaLabel={site.heroSecondaryCtaLabel}
            secondaryCtaTarget={site.heroSecondaryCtaTarget}
            section={section}
          />
        );
        break;
      case "about":
        renderedSections.push(
          <AboutSection
            key="about"
            manifesto={site.manifesto}
            stats={site.stats}
            section={section}
            orderLabel={orderLabel}
          />
        );
        break;
      case "services":
        renderedSections.push(
          <ServicesSection
            key="services"
            tracks={serviceCatalog.tracks}
            services={serviceCatalog.services}
            section={section}
            orderLabel={orderLabel}
          />
        );
        break;
      case "procurement":
        renderedSections.push(
          <ProcurementSection
            key="procurement"
            categories={procurement.categories}
            stages={procurement.stages}
            schemes={procurement.schemes}
            section={section}
            orderLabel={orderLabel}
          />
        );
        break;
      case "works":
        renderedSections.push(
          <WorksSection
            key="works"
            projects={projects}
            categories={projectCategories}
            section={section}
            orderLabel={orderLabel}
          />
        );
        break;
      case "clients":
        renderedSections.push(
          <ClientsSection
            key="clients"
            clients={clients}
            section={section}
            orderLabel={orderLabel}
          />
        );
        if (!techRendered) {
          techRendered = true;
          renderedSections.push(
            <TechMarquee key="tech-marquee" row1={tech.row1} row2={tech.row2} />
          );
        }
        break;
      case "contact":
        if (!techRendered) {
          techRendered = true;
          renderedSections.push(
            <TechMarquee key="tech-marquee" row1={tech.row1} row2={tech.row2} />
          );
        }
        renderedSections.push(
          <ContactSection
            key="contact"
            email={site.email}
            phone={site.phone}
            location={site.location}
            leadTypes={leadTypes}
            section={section}
            orderLabel={orderLabel}
          />
        );
        break;
      default:
        break;
    }
  }

  return <main>{renderedSections}</main>;
}
