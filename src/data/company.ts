import type { CompanyStat } from "@/types";

export const COMPANY_INFO = {
  shortName: "Init D Skalaloka",
  fullName: "INITIAL DHIQ SKALALOKA",
  tagline: "Architecting Digital Futures from Local Roots to Global Scale.",
  heroSubtitle:
    "Studio rekayasa digital & desain interaktif yang memadukan presisi teknologi, estetika sinematik, dan skalabilitas sistem modern.",
  manifesto:
    "Kami percaya produk digital terbaik lahir dari pertemuan antara arsitektur kode yang kokoh, desain yang bernyawa, dan pengalaman interaksi yang tak terlupakan. Di Init D Skalaloka, setiap piksel dan baris kode dirancang untuk tumbuh bersama ambisi bisnis Anda.",
  email: "init.d.skalaloka@gmail.com",
  phone: "0821-1533-2358",
  location: "Kp. Bebedahan Rt.02 Rw.05, Desa Malangbong, Kec. Malangbong, Kab. Garut",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
} as const;

export const COMPANY_STATS: CompanyStat[] = [
  { value: 48, suffix: "+", label: "Digital Products Shipped" },
  { value: 99, suffix: "%", label: "Client Retention & Uptime" },
  { value: 60, suffix: "fps", label: "Motion Performance Target" },
  { value: 6, suffix: "yr+", label: "Engineering Craftsmanship" },
];

export const TECH_ECOSYSTEM_ROW_1 = [
  "Next.js App Router",
  "TypeScript",
  "Three.js / WebGL",
  "GSAP ScrollTrigger",
  "Framer Motion",
  "Tailwind CSS",
  "Laravel API",
  "Flutter",
];

export const TECH_ECOSYSTEM_ROW_2 = [
  "Cloud Architecture",
  "Design Systems",
  "PostgreSQL",
  "Docker & CI/CD",
  "Micro-Interactions",
  "REST & GraphQL",
  "Edge Performance",
  "UI/UX Choreography",
];
