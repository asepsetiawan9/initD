"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import type { NavItem } from "@/types";

function NavAnchor({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (item.opensNewTab) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

export function Navbar({
  links,
  ctaLabel,
  ctaHref,
  brandAriaLabel,
}: {
  links: NavItem[];
  ctaLabel: string;
  ctaHref: string;
  brandAriaLabel?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#090B09]/80 backdrop-blur-xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label={brandAriaLabel ? `${brandAriaLabel} Home` : "Home"}>
          <BrandLogo className="h-9 sm:h-10" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <NavAnchor
              key={`${item.label}-${item.href}`}
              item={item}
              className="group relative text-sm font-medium text-[#9D9D9D] transition-colors hover:text-[#F4F7F3]"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#69B342] transition-all duration-300 group-hover:w-full" />
            </NavAnchor>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton href={ctaHref} variant="primary" className="px-5 py-2.5 text-xs">
            {ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Navigation"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F7F3] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/10 bg-[#090B09]/95 px-6 pb-8 pt-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((item) => (
                <NavAnchor
                  key={`${item.label}-${item.href}`}
                  item={item}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-semibold text-[#F4F7F3] transition-colors hover:text-[#69B342]"
                >
                  {item.label}
                </NavAnchor>
              ))}
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#69B342] px-6 py-3 text-sm font-semibold text-[#090B09]"
              >
                {ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
