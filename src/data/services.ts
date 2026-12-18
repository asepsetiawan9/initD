import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "web-engineering",
    index: "01",
    title: "Web & Interactive Engineering",
    subtitle: "Next.js, WebGL, High-Conversion Platforms",
    description:
      "Membangun website company profile beranimasi, portal bisnis, hingga platform SaaS dengan performa 60 FPS, SEO solid, dan arsitektur yang siap diskalakan.",
    deliverables: [
      "Next.js App Router & TypeScript",
      "GSAP / Lenis Scroll Choreography",
      "Three.js & Custom Shaders",
      "Core Web Vitals Optimization",
    ],
  },
  {
    id: "product-design",
    index: "02",
    title: "UI/UX & Motion Direction",
    subtitle: "Design Systems, Prototyping, Brand Experience",
    description:
      "Merancang identitas antarmuka yang khas dan konsisten dari sistem warna hingga micro-interaction agar produk terasa hidup dan berkelas.",
    deliverables: [
      "Brand-Aligned Design Tokens",
      "Interactive Prototypes",
      "Motion Guidelines & Accessibility",
      "Component Libraries",
    ],
  },
  {
    id: "mobile-apps",
    index: "03",
    title: "Mobile App Development",
    subtitle: "Flutter & React Native Cross-Platform",
    description:
      "Aplikasi Android & iOS dengan animasi native yang mulus, manajemen state terstruktur, serta integrasi API real-time yang aman.",
    deliverables: [
      "Flutter / React Native Apps",
      "Offline-First & Push Notifications",
      "Biometric & Secure Auth",
      "App Store & Play Store Release",
    ],
  },
  {
    id: "backend-cloud",
    index: "04",
    title: "Backend & Cloud Architecture",
    subtitle: "Laravel API, Microservices, DevOps",
    description:
      "Fondasi server dan database yang tangguh dengan pola bersih, audit keamanan menyeluruh, serta orkestrasi container yang efisien.",
    deliverables: [
      "Laravel & Node.js REST API",
      "Database Modeling & Query Tuning",
      "Docker & CI/CD Pipelines",
      "Security & Load Hardening",
    ],
  },
];
