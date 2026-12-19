import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import type { NavItem } from "@/types";

export function Footer({
  fullName,
  socials,
  links,
  copyrightYear,
}: {
  fullName: string;
  socials: Array<{ label: string; href: string }>;
  links: NavItem[];
  copyrightYear: number;
}) {
  const watermark =
    fullName.trim().split(/\s+/).pop()?.toUpperCase() || "SKALALOKA";

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#070907] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <BrandLogo className="h-11" />

          <div className="flex flex-wrap gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-[#9D9D9D] transition-colors hover:text-[#69B342]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#9D9D9D] sm:flex-row sm:items-center">
          <p>
            © {copyrightYear} {fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 font-mono">
            {links.map((item) =>
              item.opensNewTab ? (
                <a
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F7F3]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  className="hover:text-[#F4F7F3]"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>

        {/* Oversized Atmospheric Watermark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none text-center font-display text-[15vw] font-extrabold leading-none tracking-tighter text-white/[0.03]"
        >
          {watermark}
        </div>
      </div>
    </footer>
  );
}
