"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+";

interface DecodeTextProps {
  text: string;
  className?: string;
  durationMs?: number;
  triggerOnce?: boolean;
}

export function DecodeText({
  text,
  className = "",
  durationMs = 520,
  triggerOnce = true,
}: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: triggerOnce, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReduced || !inView) return;

    const totalFrames = Math.max(8, Math.round(durationMs / 36));
    let frame = 0;

    const timer = window.setInterval(() => {
      frame += 1;
      const lockedCount = Math.floor((frame / totalFrames) * text.length);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "×" || char === "/") return char;
          if (idx < lockedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 36);

    return () => window.clearInterval(timer);
  }, [text, durationMs, inView, prefersReduced]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  );
}
