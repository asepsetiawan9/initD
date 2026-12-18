import Link from "next/link";
import { BrandLogo } from "@/components/atoms/BrandLogo";
import { COMPANY_INFO } from "@/data/company";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#070907] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <BrandLogo className="h-11" />

          <div className="flex flex-wrap gap-6">
            {COMPANY_INFO.socials.map((social) => (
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
            © 2026 {COMPANY_INFO.fullName}. All rights
            reserved.
          </p>
          <div className="flex gap-6 font-mono">
            <Link href="/#about" className="hover:text-[#F4F7F3]">
              About
            </Link>
            <Link href="/#services" className="hover:text-[#F4F7F3]">
              Services
            </Link>
            <Link href="/#works" className="hover:text-[#F4F7F3]">
              Works
            </Link>
          </div>
        </div>

        {/* Oversized Atmospheric Watermark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none text-center font-display text-[15vw] font-extrabold leading-none tracking-tighter text-white/[0.03]"
        >
          SKALALOKA
        </div>
      </div>
    </footer>
  );
}
