"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === "primary"
      ? "bg-[#69B342] text-[#090B09] hover:bg-[#7CBA5B] shadow-[0_0_30px_rgba(105,179,66,0.28)]"
      : "border border-white/15 bg-white/[0.03] text-[#F4F7F3] hover:border-[#69B342]/60 hover:bg-[#69B342]/10";

  const innerContent = (
    <span
      style={{
        transform: `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)`,
      }}
      className="relative z-10 inline-flex items-center gap-2 transition-transform duration-200 ease-out"
    >
      {children}
    </span>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer disabled:opacity-50 ${baseStyles} ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {href ? (
        <Link href={href} className={sharedClasses}>
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
