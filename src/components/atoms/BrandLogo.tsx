"use client";

import { motion } from "framer-motion";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  animated?: boolean;
}

export function BrandLogo({
  className = "h-10 w-auto",
  showWordmark = true,
  animated = false,
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 120 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
        aria-label="Init D Skalaloka Logo"
      >
        {/* Top sweeping green leaf swoosh (#69B342) */}
        <motion.path
          d="M6 12C34 10 86 6 114 48C94 31 54 32 24 27C14 25 8 19 6 12Z"
          fill="#69B342"
          initial={animated ? { opacity: 0, pathLength: 0, x: -12 } : false}
          animate={animated ? { opacity: 1, pathLength: 1, x: 0 } : undefined}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* "Init." text */}
        <motion.text
          x="22"
          y="53"
          fill="#F4F7F3"
          fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="-0.02em"
          initial={animated ? { opacity: 0, y: 6 } : false}
          animate={animated ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Init.
        </motion.text>
        {/* Stylized bold D curve */}
        <motion.path
          d="M22 61C34 61 42 70 42 82V92H58C77 92 86 80 86 66C86 55 80 46 72 41C92 43 107 58 107 79C107 101 89 114 60 114H22V61Z"
          fill="#F4F7F3"
          initial={animated ? { opacity: 0, scale: 0.92 } : false}
          animate={animated ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* SKALALOKA sub-caption */}
        <motion.text
          x="61"
          y="129"
          textAnchor="middle"
          fill="#9D9D9D"
          fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          fontWeight="700"
          fontSize="11.5"
          letterSpacing="0.24em"
          initial={animated ? { opacity: 0 } : false}
          animate={animated ? { opacity: 1 } : undefined}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          SKALALOKA
        </motion.text>
      </svg>

      {showWordmark && (
        <div className="hidden sm:flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-wider text-[#F4F7F3] uppercase">
            Init D Skalaloka
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#69B342] uppercase mt-1">
            Initial Dhiq Skalaloka
          </span>
        </div>
      )}
    </div>
  );
}
