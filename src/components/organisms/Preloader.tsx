"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/atoms/BrandLogo";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("initd_preloader_seen");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadySeen || prefersReduced) {
      const hideTimer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(hideTimer);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("initd_preloader_seen", "1");
          setVisible(false);
        }, 320);
      } else {
        setProgress(current);
      }
    }, 85);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#090B09] px-6 py-10"
        >
          <div className="flex w-full max-w-7xl items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-[#9D9D9D]">
            <span>Init D Skalaloka</span>
            <span className="text-[#69B342]">System Boot</span>
          </div>

          <div className="flex flex-col items-center gap-6">
            <BrandLogo className="h-20 sm:h-24" showWordmark={false} animated />
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-[#69B342]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.15 }}
              />
            </div>
          </div>

          <div className="flex w-full max-w-7xl items-end justify-between">
            <span className="font-mono text-xs tracking-widest text-[#9D9D9D] uppercase">
              Digital Craft & Architecture
            </span>
            <span className="font-mono text-3xl sm:text-5xl font-bold tabular-nums text-[#F4F7F3]">
              {String(progress).padStart(3, "0")}
              <span className="text-[#69B342]">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
