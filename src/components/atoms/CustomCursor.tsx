"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");

      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor ?? "VIEW");
        setIsPointer(true);
      } else if (interactive) {
        setLabel("");
        setIsPointer(true);
      } else {
        setLabel("");
        setIsPointer(false);
      }
    };

    const handleLeave = () => setIsVisible(false);

    const animate = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out ${
        label
          ? "h-16 w-16 bg-[#69B342] text-[#090B09] shadow-[0_0_28px_rgba(105,179,66,0.45)]"
          : isPointer
          ? "h-9 w-9 border border-[#69B342] bg-[#69B342]/15 backdrop-blur-xs"
          : "h-3.5 w-3.5 bg-[#69B342] shadow-[0_0_12px_rgba(105,179,66,0.6)]"
      }`}
    >
      {label && (
        <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
          {label}
        </span>
      )}
    </div>
  );
}
