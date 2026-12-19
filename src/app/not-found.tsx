import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { HudGridOverlay } from "@/components/atoms/HudGridOverlay";
import { MagneticButton } from "@/components/atoms/MagneticButton";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-6 pt-28 pb-20">
      <HudGridOverlay className="opacity-40" />

      <div className="relative z-10 mx-auto max-w-xl rounded-3xl border border-white/[0.08] bg-[#121512]/90 p-8 text-center backdrop-blur-md sm:p-12">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#69B342]/35 bg-[#69B342]/10 text-[#69B342]">
          <Compass className="h-6 w-6" />
        </div>

        <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
          HTTP 404 // ROUTE NOT FOUND
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-4xl">
          Halaman Tidak Ditemukan
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
          Dossier atau tautan yang Anda akses tidak tersedia, telah dipindahkan,
          atau belum dipublikasikan.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </MagneticButton>
          <Link
            href="/#works"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#D9EAD0] transition-colors hover:border-[#69B342]"
          >
            Lihat Portofolio
          </Link>
        </div>
      </div>
    </main>
  );
}
