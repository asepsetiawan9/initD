import type { ProjectItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "verdant-grid-energy",
    index: "01",
    title: "Verdant Grid OS",
    client: "Nusantara Renewables",
    year: "2026",
    category: "Web Platform",
    tagline: "Real-time telemetry & interactive 3D energy grid command center.",
    summary:
      "Platform pemantauan jaringan energi terbarukan berbasis web dengan visualisasi spasial 3D real-time dan analitik prediktif untuk ribuan node sensor.",
    challenge:
      "Menampilkan jutaan titik telemetri secara real-time di browser tanpa mengorbankan frame rate dan kemudahan navigasi operator.",
    solution:
      "Menggabungkan Next.js App Router, WebGL instanced rendering, dan arsitektur streaming state teroptimasi untuk menjaga performa tetap di 60 FPS.",
    techStack: ["Next.js", "TypeScript", "Three.js", "WebSockets", "Tailwind CSS"],
    accentColor: "#69B342",
    gradientFrom: "#10210C",
    gradientTo: "#090B09",
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Active Nodes", value: "12,400+" },
      { label: "Latency Drop", value: "-64%" },
    ],
    liveUrl: "https://skalaloka.id",
  },
  {
    slug: "karsa-commerce-engine",
    index: "02",
    title: "Karsa Omnichannel",
    client: "Karsa Retail Group",
    year: "2026",
    category: "Web Platform",
    tagline: "High-velocity headless commerce with cinematic product storytelling.",
    summary:
      "Ekosistem e-commerce headless dengan transisi halaman tanpa jeda, pratinjau produk interaktif, dan sinkronisasi stok multi-gudang.",
    challenge:
      "Website lama memiliki bounce rate tinggi akibat waktu muat berat dan pengalaman checkout yang kaku di perangkat mobile.",
    solution:
      "Redesain total dengan arsitektur edge-cached Next.js, Lenis smooth scroll, dan alur checkout 2-langkah yang responsif.",
    techStack: ["Next.js", "GSAP", "Framer Motion", "Laravel API", "Redis"],
    accentColor: "#7CBA5B",
    gradientFrom: "#142412",
    gradientTo: "#0D100D",
    metrics: [
      { label: "Conversion Lift", value: "+42%" },
      { label: "LCP Speed", value: "0.8s" },
      { label: "Mobile Share", value: "78%" },
    ],
  },
  {
    slug: "lokananta-mobility",
    index: "03",
    title: "Lokananta Fleet",
    client: "Lokananta Logistics",
    year: "2025",
    category: "Mobile App",
    tagline: "Smart logistics & driver companion app built for zero-downtime routes.",
    summary:
      "Aplikasi mobile pendamping kurir dan manajemen armada dengan pelacakan GPS presisi, pemindaian QR instan, dan mode offline otomatis.",
    challenge:
      "Kurir sering beroperasi di area sinyal lemah sehingga sinkronisasi bukti pengiriman kerap gagal atau duplikat.",
    solution:
      "Membangun local-first queue engine di Flutter yang melakukan sinkronisasi idempoten otomatis begitu koneksi pulih.",
    techStack: ["Flutter", "Riverpod", "Google Maps SDK", "Laravel Sanctum"],
    accentColor: "#69B342",
    gradientFrom: "#0E1C11",
    gradientTo: "#090B09",
    metrics: [
      { label: "Daily Deliveries", value: "35K+" },
      { label: "Sync Success", value: "99.9%" },
      { label: "App Rating", value: "4.9★" },
    ],
  },
  {
    slug: "aura-spatial-identity",
    index: "04",
    title: "Aura Spatial Studio",
    client: "Aura Architecture",
    year: "2025",
    category: "Branding & 3D",
    tagline: "Interactive architectural showcase with scroll-driven spatial depth.",
    summary:
      "Situs portofolio firma arsitektur kontemporer yang menerjemahkan maket bangunan ke dalam pengalaman WebGL interaktif dan tipografi editorial.",
    challenge:
      "Menonjolkan detail material dan pencahayaan ruang arsitektur secara digital tanpa membuat pengunjung menunggu loading lama.",
    solution:
      "Mengimplementasikan progressive asset loading, custom GLSL atmospheric fog, dan koreografi GSAP ScrollTrigger.",
    techStack: ["Three.js", "GLSL Shaders", "GSAP", "Next.js", "Tailwind CSS"],
    accentColor: "#D9EAD0",
    gradientFrom: "#182117",
    gradientTo: "#090B09",
    metrics: [
      { label: "Avg. Session", value: "4m 18s" },
      { label: "Design Award", value: "SOTD" },
      { label: "Asset Size", value: "<1.4MB" },
    ],
  },
];
