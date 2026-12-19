export interface ApiEnvelope<T> {
  data: T;
  meta?: {
    version?: string;
    generated_at?: string;
    pagination?: {
      current_page?: number;
      last_page?: number;
      per_page?: number;
      total?: number;
    };
    [key: string]: unknown;
  };
  links?: {
    first?: string | null;
    last?: string | null;
    prev?: string | null;
    next?: string | null;
  };
}

export interface ApiErrorPayload {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface ApiMedia {
  url: string;
  alt: string;
  label: string | null;
  kind: "desktop" | "mobile" | "field" | "fullpage";
  width: number | null;
  height: number | null;
  placeholder: string | null;
}

export interface ApiSitePayload {
  settings: {
    company?: {
      short_name?: string;
      full_name?: string;
      tagline?: string;
      manifesto?: string;
      [key: string]: unknown;
    };
    contact?: {
      email?: string;
      phone_display?: string;
      whatsapp_number?: string;
      address?: string;
      lead_success_message?: string;
      [key: string]: unknown;
    };
    hero?: {
      subtitle?: string;
      primary_cta_label?: string;
      primary_cta_target?: string;
      secondary_cta_label?: string;
      secondary_cta_target?: string;
      [key: string]: unknown;
    };
    seo?: {
      default_title?: string;
      title_template?: string;
      default_description?: string;
      [key: string]: unknown;
    };
    [group: string]: Record<string, unknown> | undefined;
  };
  social_links: Array<{
    platform: string;
    label: string;
    url: string;
    icon: string | null;
  }>;
  navigation: Record<
    string,
    Array<{
      label: string;
      target_type: string;
      target: string;
      opens_new_tab: boolean;
      children: unknown[];
    }>
  >;
  hero_cycling_words: string[];
  stats: Array<{
    value: number;
    prefix: string | null;
    suffix: string;
    label: string;
    description: string | null;
  }>;
  page_sections: Array<{
    key: string;
    order: number;
    eyebrow: string | null;
    heading: string | null;
    subheading: string | null;
    body: string | null;
    cta_label: string | null;
    cta_target: string | null;
    extra: Record<string, unknown> | null;
  }>;
}

export interface ApiTechItem {
  name: string;
  group: string | null;
  marquee_row: number;
  icon: string | null;
}

export interface ApiServiceCatalog {
  tracks: Array<{
    code: string;
    name: string;
    tagline: string | null;
    description: string | null;
    accent_color: string | null;
  }>;
  services: Array<{
    slug: string;
    track: { code: string; name: string } | null;
    title: string;
    subtitle: string;
    description: string;
    icon: string | null;
    deliverables: string[];
  }>;
}

export interface ApiProcurementPayload {
  categories: Array<{
    code: string;
    slug: string;
    title: string;
    summary: string;
    icon: string | null;
    items: string[];
  }>;
  stages: Array<{
    step: string;
    title: string;
    detail: string;
    icon: string | null;
  }>;
  schemes: Array<{
    name: string;
    description: string | null;
    is_official_channel: boolean;
    proof_url: string | null;
  }>;
}

export interface ApiClient {
  slug: string;
  name: string;
  sector: {
    slug: string;
    name: string;
  } | null;
  location: string;
  scope: string;
  website_url: string | null;
  logo: ApiMedia | null;
}

export interface ApiEnumBadge {
  value: string;
  label: string;
}

export interface ApiProjectCategory {
  slug: string;
  name: string;
  description: string | null;
}

export interface ApiProjectSummary {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  client: { name: string; slug: string | null };
  category: { slug: string; name: string } | null;
  delivery: ApiEnumBadge;
  visibility: ApiEnumBadge;
  platforms: Array<{ slug: string; name: string; icon: string | null }>;
  tech_stack?: string[];
  theme: {
    accent: string | null;
    gradient_from: string | null;
    gradient_to: string | null;
  };
  live_url?: string | null;
  play_store_url?: string | null;
  is_mockup_preview: boolean;
  is_featured: boolean;
  cover: ApiMedia | null;
  gallery?: ApiMedia[];
}

export interface ApiProjectDetail extends ApiProjectSummary {
  summary: string;
  challenge: string;
  solution: string;
  tech_stack: string[];
  live_url: string | null;
  play_store_url: string | null;
  fullpage: ApiMedia | null;
  gallery: ApiMedia[];
  metrics: Array<{ label: string; value: string }>;
  procurement_scope: Array<{ label: string; value: string }>;
  architecture_flow: string[];
  seo: {
    title: string;
    description: string;
    og_image: string | null;
    noindex: boolean;
  };
  next_project: { slug: string; title: string } | null;
}

export interface ApiLeadFieldSchema {
  name: string;
  label: string;
  type:
    | "text"
    | "number"
    | "select"
    | "multiselect"
    | "date"
    | "textarea"
    | "checkbox"
    | "email"
    | "phone";
  required?: boolean;
  max?: number;
  min?: number;
  options_source?: string;
  options?: Array<{ value: string; label: string }>;
}

export interface ApiLeadType {
  code: string;
  name: string;
  description: string | null;
  form_schema: ApiLeadFieldSchema[];
}

export interface ApiLeadSubmitPayload {
  lead_type: string;
  name: string;
  email: string;
  phone?: string | null;
  organization?: string | null;
  message: string;
  payload?: Record<string, string | number | null>;
  honeypot?: string;
  form_started_at?: number;
  consent: boolean;
  source_page?: string;
}
