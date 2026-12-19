"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CompanyStat, PageSectionView } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_HIGHLIGHT_WORDS = [
  "init",
  "d",
  "skalaloka",
  "arsitektur",
  "sistem",
  "infrastruktur",
  "fisik",
  "kesatuan",
];

function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: value,
            duration: 1.4,
            ease: "power3.out",
            onUpdate: () => setCount(Math.round(obj.val)),
          });
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="group rounded-2xl border border-white/[0.08] bg-[#121512]/70 p-6 transition-colors duration-300 hover:border-[#69B342]/40"
    >
      <div className="font-display text-4xl font-bold tabular-nums text-[#F4F7F3] sm:text-5xl">
        {count}
        <span className="text-[#69B342]">{suffix}</span>
      </div>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#9D9D9D]">
        {label}
      </p>
    </div>
  );
}

export function AboutSection({
  manifesto,
  stats,
  section,
  orderLabel = "01",
}: {
  manifesto: string;
  stats: CompanyStat[];
  section?: PageSectionView;
  orderLabel?: string;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const text = manifesto || section?.body || "";
  const words = text ? text.split(" ") : [];

  const configuredHighlights = section?.extra?.highlight_words;
  const highlightSet = new Set(
    (Array.isArray(configuredHighlights) && configuredHighlights.length > 0
      ? configuredHighlights.filter((w): w is string => typeof w === "string")
      : DEFAULT_HIGHLIGHT_WORDS
    ).map((w) => w.toLowerCase().replace(/[.,;:!?]/g, ""))
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const wordSpans = container.querySelectorAll(".manifesto-word");
      gsap.fromTo(
        wordSpans,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "center 45%",
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#69B342]" />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
            {orderLabel} / {section?.eyebrow || "Manifesto & Identity"}
          </span>
        </div>

        <p className="font-display text-2xl font-medium leading-[1.35] tracking-tight sm:text-4xl lg:text-[2.75rem]">
          {words.map((word, index) => {
            const normalized = word.toLowerCase().replace(/[.,;:!?]/g, "");
            return (
              <span
                key={`${word}-${index}`}
                className={`manifesto-word mr-[0.28em] inline-block transition-opacity ${
                  highlightSet.has(normalized) ? "text-[#69B342]" : "text-[#F4F7F3]"
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>

        {stats.length > 0 && (
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
