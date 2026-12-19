"use client";

import type { ReactNode } from "react";

interface ViewfinderFrameProps {
  children: ReactNode;
  className?: string;
  cornerClassName?: string;
  codeLabel?: string;
  active?: boolean;
}

export function ViewfinderFrame({
  children,
  className = "",
  cornerClassName = "border-[#69B342]",
  codeLabel,
  active = false,
}: ViewfinderFrameProps) {
  const lockClass = active
    ? "translate-x-0 translate-y-0 opacity-100"
    : "opacity-45 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0";

  return (
    <div className={`group relative ${className}`}>
      {/* Top-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 z-20 h-3.5 w-3.5 border-t-2 border-l-2 transition-all duration-300 ease-out -translate-x-1 -translate-y-1 ${cornerClassName} ${lockClass}`}
      />
      {/* Top-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 z-20 h-3.5 w-3.5 border-t-2 border-r-2 transition-all duration-300 ease-out translate-x-1 -translate-y-1 ${cornerClassName} ${lockClass}`}
      />
      {/* Bottom-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-3.5 w-3.5 border-b-2 border-l-2 transition-all duration-300 ease-out -translate-x-1 translate-y-1 ${cornerClassName} ${lockClass}`}
      />
      {/* Bottom-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-3.5 w-3.5 border-b-2 border-r-2 transition-all duration-300 ease-out translate-x-1 translate-y-1 ${cornerClassName} ${lockClass}`}
      />

      {codeLabel && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-2 z-20 font-mono text-[9px] uppercase tracking-[0.22em] text-[#69B342]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          {codeLabel}
        </span>
      )}

      {children}
    </div>
  );
}
