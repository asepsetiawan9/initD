import type {
  ApiClient,
  ApiMedia,
  ApiProcurementPayload,
  ApiProjectCategory,
  ApiProjectDetail,
  ApiProjectSummary,
  ApiServiceCatalog,
  ApiSitePayload,
} from "@/types/api";
import type {
  ClientItem,
  CompanyStat,
  NavItem,
  PageSectionView,
  ProcurementCategoryItem,
  ProcurementStageItem,
  ProjectCategoryOption,
  ProjectDelivery,
  ProjectItem,
  ProjectMedia,
  ProjectVisibility,
  ServiceItem,
  ServiceTrackOption,
} from "@/types";

export interface CompanySiteView {
  shortName: string;
  fullName: string;
  tagline: string;
  manifesto: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  heroSubtitle: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaTarget: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaTarget: string;
  socials: Array<{ label: string; href: string }>;
  navbarLinks: NavItem[];
  footerLinks: NavItem[];
  heroCyclingWords: string[];
  stats: CompanyStat[];
  pageSections: PageSectionView[];
  seoTitleTemplate: string;
  copyrightYear: number;
}

const DEFAULT_MEDIA: ProjectMedia = {
  src: "/images/projects/placeholder.svg",
  alt: "Project preview",
  kind: "desktop",
  width: 1600,
  height: 1000,
};

export function resolveSiteHref(
  target: string | null | undefined,
  fallback = "/#contact"
): string {
  const trimmed = target?.trim() ?? "";
  if (!trimmed) return fallback;
  if (/^javascript:/i.test(trimmed)) return fallback;
  if (trimmed.startsWith("#")) return `/${trimmed}`;
  return trimmed;
}

function mapMedia(media: ApiMedia | null | undefined, fallbackAlt: string): ProjectMedia {
  if (!media) {
    return { ...DEFAULT_MEDIA, alt: fallbackAlt };
  }
  return {
    src: media.url,
    alt: media.alt || fallbackAlt,
    kind: media.kind || "desktop",
    width: media.width ?? 1600,
    height: media.height ?? 1000,
    label: media.label ?? undefined,
  };
}

function mapNavigationItems(
  items:
    | Array<{
        label: string;
        target_type: string;
        target: string;
        opens_new_tab: boolean;
      }>
    | undefined
): NavItem[] {
  return (items ?? []).map((item) => ({
    label: item.label,
    href: resolveSiteHref(item.target, "/"),
    targetType: item.target_type,
    opensNewTab: Boolean(item.opens_new_tab || item.target_type === "external"),
  }));
}

function mapPageSections(
  sections: ApiSitePayload["page_sections"] | undefined
): PageSectionView[] {
  return (sections ?? []).map((sec) => ({
    key: sec.key,
    order: sec.order,
    eyebrow: sec.eyebrow ?? "",
    heading: sec.heading ?? "",
    subheading: sec.subheading ?? "",
    body: sec.body ?? "",
    ctaLabel: sec.cta_label ?? "",
    ctaTarget: sec.cta_target ? resolveSiteHref(sec.cta_target) : "",
    extra: sec.extra ?? null,
  }));
}

export function mapSitePayload(
  site: ApiSitePayload | null,
  generatedAt?: string
): CompanySiteView {
  const company = site?.settings?.company ?? {};
  const contact = site?.settings?.contact ?? {};
  const hero = site?.settings?.hero ?? {};
  const seo = site?.settings?.seo ?? {};

  const parsedYear = generatedAt ? new Date(generatedAt).getUTCFullYear() : NaN;
  const copyrightYear = Number.isFinite(parsedYear) ? parsedYear : 2026;

  return {
    shortName: String(company.short_name ?? "Init D Skalaloka"),
    fullName: String(company.full_name ?? "INITIAL DHIQ SKALALOKA"),
    tagline: String(
      company.tagline ?? "Build Digital Systems × Supply Real Infrastructure."
    ),
    manifesto: String(company.manifesto ?? ""),
    email: String(contact.email ?? ""),
    phone: String(contact.phone_display ?? ""),
    whatsapp: String(contact.whatsapp_number ?? ""),
    location: String(contact.address ?? ""),
    heroSubtitle: String(hero.subtitle ?? ""),
    heroPrimaryCtaLabel: String(hero.primary_cta_label ?? "Konsultasi Proyek"),
    heroPrimaryCtaTarget: resolveSiteHref(
      typeof hero.primary_cta_target === "string"
        ? hero.primary_cta_target
        : "#contact"
    ),
    heroSecondaryCtaLabel: String(hero.secondary_cta_label ?? "Lihat Portofolio"),
    heroSecondaryCtaTarget: resolveSiteHref(
      typeof hero.secondary_cta_target === "string"
        ? hero.secondary_cta_target
        : "#works",
      "/#works"
    ),
    socials: (site?.social_links ?? []).map((s) => ({
      label: s.label,
      href: s.url,
    })),
    navbarLinks: mapNavigationItems(site?.navigation?.navbar),
    footerLinks: mapNavigationItems(site?.navigation?.footer_primary),
    heroCyclingWords:
      site?.hero_cycling_words && site.hero_cycling_words.length > 0
        ? site.hero_cycling_words
        : ["Sistem.", "Aplikasi.", "Pengadaan.", "Infrastruktur."],
    stats: (site?.stats ?? []).map((s) => ({
      value: s.value,
      suffix: s.suffix,
      label: s.label,
    })),
    pageSections: mapPageSections(site?.page_sections),
    seoTitleTemplate:
      typeof seo.title_template === "string" && seo.title_template.includes("%s")
        ? seo.title_template
        : "%s | Init D Skalaloka",
    copyrightYear,
  };
}

export function mapServiceCatalog(catalog: ApiServiceCatalog | null): {
  tracks: ServiceTrackOption[];
  services: ServiceItem[];
} {
  return {
    tracks: (catalog?.tracks ?? []).map((t) => ({
      code: t.code,
      name: t.name,
      tagline: t.tagline ?? "",
      description: t.description ?? "",
      accentColor: t.accent_color ?? "#69B342",
    })),
    services: (catalog?.services ?? []).map((svc, idx) => ({
      id: svc.slug,
      index: String(idx + 1).padStart(2, "0"),
      track: svc.track?.code ?? "build",
      title: svc.title,
      subtitle: svc.subtitle,
      description: svc.description,
      deliverables: svc.deliverables ?? [],
    })),
  };
}

export function mapProcurement(data: ApiProcurementPayload | null): {
  categories: ProcurementCategoryItem[];
  stages: ProcurementStageItem[];
  schemes: Array<{ name: string; detail: string }>;
} {
  return {
    categories: (data?.categories ?? []).map((cat) => ({
      id: cat.slug,
      code: cat.code,
      title: cat.title,
      summary: cat.summary,
      items: cat.items ?? [],
    })),
    stages: (data?.stages ?? []).map((st) => ({
      step: st.step,
      title: st.title,
      detail: st.detail,
    })),
    schemes: (data?.schemes ?? []).map((sc) => ({
      name: sc.name,
      detail: sc.description ?? "",
    })),
  };
}

export function mapClients(clients: ApiClient[] | null): ClientItem[] {
  return (clients ?? []).map((client, idx) => ({
    id: client.slug,
    index: String(idx + 1).padStart(2, "0"),
    name: client.name,
    sector: client.sector?.name ?? "Enterprise",
    sectorSlug: client.sector?.slug ?? "",
    location: client.location,
    scope: client.scope,
  }));
}

export function mapProjectCategories(
  categories: ApiProjectCategory[] | null
): ProjectCategoryOption[] {
  return (categories ?? []).map((cat) => ({
    slug: cat.slug,
    name: cat.name,
    description: cat.description ?? undefined,
  }));
}

export function mapProjectSummary(
  project: ApiProjectSummary,
  idx: number
): ProjectItem {
  return {
    slug: project.slug,
    index: String(idx + 1).padStart(2, "0"),
    title: project.title,
    client: project.client?.name ?? "Klien Terverifikasi",
    year: project.year,
    category: project.category?.name ?? "System & Web",
    categorySlug: project.category?.slug ?? "",
    delivery: (project.delivery?.value ?? "software") as ProjectDelivery,
    visibility: (project.visibility?.value ?? "internal") as ProjectVisibility,
    platforms: (project.platforms ?? []).map((p) => p.name),
    platformSlugs: (project.platforms ?? []).map((p) => p.slug),
    tagline: project.tagline,
    summary: project.tagline,
    challenge: "",
    solution: "",
    techStack: project.tech_stack ?? [],
    accentColor: project.theme?.accent ?? "#69B342",
    gradientFrom: project.theme?.gradient_from ?? "#121512",
    gradientTo: project.theme?.gradient_to ?? "#090B09",
    liveUrl: project.live_url ?? undefined,
    playStoreUrl: project.play_store_url ?? undefined,
    cover: mapMedia(project.cover, project.title),
    gallery: (project.gallery ?? []).map((m) => mapMedia(m, project.title)),
    metrics: [],
    isMockupPreview: project.is_mockup_preview,
  };
}

export function mapProjectDetail(
  project: ApiProjectDetail,
  idx = 0
): ProjectItem {
  const summary = mapProjectSummary(project, idx);
  return {
    ...summary,
    summary: project.summary || project.tagline,
    challenge: project.challenge,
    solution: project.solution,
    techStack: project.tech_stack ?? [],
    liveUrl: project.live_url ?? undefined,
    playStoreUrl: project.play_store_url ?? undefined,
    gallery: (project.gallery ?? []).map((m) => mapMedia(m, project.title)),
    metrics: project.metrics ?? [],
    procurementScope:
      project.procurement_scope && project.procurement_scope.length > 0
        ? project.procurement_scope
        : undefined,
    architectureFlow:
      project.architecture_flow && project.architecture_flow.length > 0
        ? project.architecture_flow
        : undefined,
  };
}
