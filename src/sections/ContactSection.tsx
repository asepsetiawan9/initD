"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import type { ApiErrorPayload, ApiLeadFieldSchema, ApiLeadType } from "@/types/api";
import type { PageSectionView } from "@/types";

type DynamicFieldValue = string | boolean | string[];

export function ContactSection({
  email: companyEmail,
  phone: companyPhone,
  location: companyLocation,
  leadTypes,
  section,
  orderLabel = "06",
}: {
  email: string;
  phone: string;
  location: string;
  leadTypes: ApiLeadType[];
  section?: PageSectionView;
  orderLabel?: string;
}) {
  const defaultCode = leadTypes[0]?.code ?? "build";
  const [mode, setMode] = useState<string>(defaultCode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [dynamicValues, setDynamicValues] = useState<
    Record<string, DynamicFieldValue>
  >({});
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const formStartedAtRef = useRef<number>(0);
  const formTokenRef = useRef<string>("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const refreshChallenge = useCallback(async () => {
    formStartedAtRef.current = Math.floor(Date.now() / 1000);
    formTokenRef.current = "";
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as { data?: { form_token?: string } };
      if (json?.data?.form_token) {
        formTokenRef.current = json.data.form_token;
      }
    } catch {
      // Fall back to form_started_at timing check if challenge prefetch fails.
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshChallenge();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [refreshChallenge]);

  const activeLeadType =
    leadTypes.find((lt) => lt.code === mode) ?? leadTypes[0] ?? null;

  const handleModeChange = (nextCode: string) => {
    setMode(nextCode);
    setDynamicValues({});
    setFieldErrors({});
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const renderFieldError = (fieldKey: string) => {
    const msgs = fieldErrors[fieldKey];
    if (!msgs || msgs.length === 0) return null;
    return (
      <p className="mt-1.5 font-mono text-[11px] text-red-400">{msgs[0]}</p>
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !consent) return;

    setStatus("sending");
    setFeedback("");
    setFieldErrors({});

    const payload: Record<string, string | number | boolean | string[]> = {};
    for (const field of activeLeadType?.form_schema ?? []) {
      const val = dynamicValues[field.name];
      if (field.type === "checkbox") {
        if (typeof val === "boolean") {
          payload[field.name] = val;
        }
        continue;
      }
      if (field.type === "multiselect") {
        if (Array.isArray(val) && val.length > 0) {
          payload[field.name] = val;
        }
        continue;
      }
      const raw = typeof val === "string" ? val.trim() : "";
      if (!raw) continue;
      payload[field.name] = field.type === "number" ? Number(raw) : raw;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_type: activeLeadType?.code ?? mode,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          organization: organization.trim() || null,
          message: message.trim(),
          payload,
          honeypot,
          form_started_at: formStartedAtRef.current || undefined,
          form_token: formTokenRef.current || undefined,
          consent,
          source_page: typeof window !== "undefined" ? window.location.pathname : "/",
        }),
      });

      const json = (await res.json().catch(() => null)) as
        | (ApiErrorPayload & { data?: { message?: string } })
        | null;

      if (!res.ok) {
        setStatus("error");
        setFieldErrors(json?.errors ?? {});
        setFeedback(
          json?.message ?? "Permintaan gagal dikirim. Periksa kembali isian Anda."
        );
        return;
      }

      setStatus("sent");
      setFeedback(
        json?.data?.message ??
          "Permintaan penawaran Anda telah kami terima. Tim kami akan menghubungi Anda maksimal 1x24 jam kerja."
      );
      setName("");
      setEmail("");
      setPhone("");
      setOrganization("");
      setMessage("");
      setDynamicValues({});
      void refreshChallenge();
    } catch {
      setStatus("error");
      setFeedback("Koneksi ke server terganggu. Silakan coba lagi beberapa saat.");
    }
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
                {orderLabel} / {section?.eyebrow || "Start a Conversation"}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              {section?.heading || "Diskusikan Proyek atau Pengadaan Anda"}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
              {section?.body ||
                "Pilih jalur layanan, kirim detail kebutuhan, dan tim kami akan menyiapkan proposal teknis maupun RAB."}
            </p>

            <div className="mt-10 flex flex-col gap-5">
              {companyEmail && (
                <a
                  href={`mailto:${companyEmail}`}
                  className="flex items-center gap-4 text-sm text-[#D9EAD0] transition-colors hover:text-[#69B342]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                    <Mail className="h-4 w-4 text-[#69B342]" />
                  </span>
                  <span>{companyEmail}</span>
                </a>
              )}
              {companyPhone && (
                <a
                  href={`tel:${companyPhone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center gap-4 text-sm text-[#D9EAD0] transition-colors hover:text-[#69B342]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                    <Phone className="h-4 w-4 text-[#69B342]" />
                  </span>
                  <span>{companyPhone}</span>
                </a>
              )}
              {companyLocation && (
                <div className="flex items-center gap-4 text-sm text-[#D9EAD0]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#121512]">
                    <MapPin className="h-4 w-4 text-[#69B342]" />
                  </span>
                  <span>{companyLocation}</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/[0.08] bg-[#121512]/90 p-6 sm:p-10"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {leadTypes.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-[#090B09] p-1.5">
                  {leadTypes.map((lt) => (
                    <button
                      key={lt.code}
                      type="button"
                      onClick={() => handleModeChange(lt.code)}
                      className={`flex-1 cursor-pointer rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                        (activeLeadType?.code ?? mode) === lt.code
                          ? "bg-[#69B342] font-semibold text-[#090B09]"
                          : "text-[#9D9D9D] hover:text-[#F4F7F3]"
                      }`}
                    >
                      {lt.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama PIC / Penanggung Jawab"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                  {renderFieldError("name")}
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    Email Bisnis *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@instansi.id"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                  {renderFieldError("email")}
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    WhatsApp / Telepon
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xx-xxxx-xxxx"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                  {renderFieldError("phone")}
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                  >
                    Instansi / Perusahaan
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Desa / Sekolah / PT"
                    className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                  />
                  {renderFieldError("organization")}
                </div>

                {(activeLeadType?.form_schema ?? []).map((field) => (
                  <DynamicFormField
                    key={field.name}
                    field={field}
                    value={dynamicValues[field.name]}
                    error={renderFieldError(field.name)}
                    onChange={(nextValue) =>
                      setDynamicValues((prev) => ({
                        ...prev,
                        [field.name]: nextValue,
                      }))
                    }
                  />
                ))}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
                >
                  Ringkasan Proyek *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    activeLeadType?.description ||
                    "Ceritakan kebutuhan sistem atau pengadaan Anda beserta target timeline..."
                  }
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
                />
                {renderFieldError("message")}
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs text-[#9D9D9D]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 accent-[#69B342]"
                />
                <span>
                  Saya menyetujui data kontak ini digunakan tim Init D Skalaloka
                  untuk menindaklanjuti konsultasi atau penawaran proyek.
                </span>
              </label>
              {renderFieldError("consent")}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    "Mengirim..."
                  ) : status === "sent" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Permintaan Terkirim
                    </>
                  ) : (
                    <>
                      {section?.ctaLabel || "Kirim Permintaan"}
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </MagneticButton>

                {status === "sent" && feedback && (
                  <span className="font-mono text-xs text-[#69B342]">
                    {feedback}
                  </span>
                )}
                {status === "error" && feedback && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {feedback}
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

function DynamicFormField({
  field,
  value,
  error,
  onChange,
}: {
  field: ApiLeadFieldSchema;
  value: DynamicFieldValue | undefined;
  error: React.ReactNode;
  onChange: (nextValue: DynamicFieldValue) => void;
}) {
  const fieldId = `dynamic-${field.name}`;
  const isFullWidth =
    field.type === "textarea" ||
    field.type === "multiselect" ||
    field.type === "checkbox";

  const stringValue = typeof value === "string" ? value : "";
  const selectedValues = Array.isArray(value) ? value : [];

  return (
    <div className={isFullWidth ? "sm:col-span-2" : undefined}>
      {field.type !== "checkbox" && (
        <label
          htmlFor={fieldId}
          className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9D9D9D]"
        >
          {field.label}
          {field.required ? " *" : ""}
        </label>
      )}

      {field.type === "select" ? (
        <select
          id={fieldId}
          required={Boolean(field.required)}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] outline-none transition-colors focus:border-[#69B342]"
        >
          <option value="">Pilih {field.label}</option>
          {(field.options ?? []).map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.type === "multiselect" ? (
        <div className="flex flex-wrap gap-2">
          {(field.options ?? []).map((opt) => {
            const active = selectedValues.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  const next = active
                    ? selectedValues.filter((v) => v !== opt.value)
                    : [...selectedValues, opt.value];
                  onChange(next);
                }}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#69B342] bg-[#69B342]/15 text-[#D9EAD0]"
                    : "border-white/10 bg-[#090B09] text-[#9D9D9D] hover:text-[#F4F7F3]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      ) : field.type === "textarea" ? (
        <textarea
          id={fieldId}
          rows={3}
          required={Boolean(field.required)}
          maxLength={field.max}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-full resize-none rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
        />
      ) : field.type === "checkbox" ? (
        <label className="flex cursor-pointer items-center gap-3 text-xs text-[#D9EAD0]">
          <input
            id={fieldId}
            type="checkbox"
            checked={Boolean(value)}
            required={Boolean(field.required)}
            onChange={(e) => onChange(e.target.checked)}
            className="h-4 w-4 accent-[#69B342]"
          />
          <span>
            {field.label}
            {field.required ? " *" : ""}
          </span>
        </label>
      ) : (
        <input
          id={fieldId}
          type={
            field.type === "number"
              ? "number"
              : field.type === "date"
                ? "date"
                : field.type === "email"
                  ? "email"
                  : field.type === "phone"
                    ? "tel"
                    : "text"
          }
          required={Boolean(field.required)}
          min={field.min}
          maxLength={field.max}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#090B09] px-4 py-3 text-sm text-[#F4F7F3] placeholder:text-[#9D9D9D]/50 outline-none transition-colors focus:border-[#69B342]"
        />
      )}
      {error}
    </div>
  );
}
