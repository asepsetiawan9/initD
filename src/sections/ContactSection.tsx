"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import { COMPANY_INFO } from "@/data/company";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    }, 800);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
                04 / Start a Conversation
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              Let&apos;s Build Something Extraordinary.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
              Siap membawa produk digital atau company profile Anda ke level
              berikutnya? Ceritakan visi Anda kepada tim Init D Skalaloka.
            </p>

            <div className="mt-10 flex flex-col gap-5">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-4 text-sm text-[#D9EAD0] transition-colors hover:text-[#69B342]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                  <Mail className="h-4 w-4 text-[#69B342]" />
                </span>
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-4 text-sm text-[#D9EAD0] transition-colors hover:text-[#69B342]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                  <Phone className="h-4 w-4 text-[#69B342]" />
                </span>
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <div className="flex items-center gap-4 text-sm text-[#D9EAD0]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                  <MapPin className="h-4 w-4 text-[#69B342]" />
                </span>
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/[0.08] bg-[#121512]/90 p-6 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    Nama / Perusahaan
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Bos Asep — PT Skalaloka"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    Email Bisnis
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@company.id"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                >
                  Ringkasan Proyek
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan website, aplikasi, atau target timeline Anda..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    "Sending Brief..."
                  ) : status === "sent" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Brief Received!
                    </>
                  ) : (
                    <>
                      Send Project Brief
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </MagneticButton>

                {status === "sent" && (
                  <span className="font-mono text-xs text-[#69B342]">
                    Simulasi frontend terkirim — siap dihubungkan ke API backend.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
