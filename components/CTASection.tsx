"use client";

import { useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/business";

export function CTASection() {
  const t = useTranslations("cta");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="relative overflow-hidden bg-brand-900 py-16 md:py-20">
      {/* Subtle decorative rings */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[15%] -top-[30%] h-[500px] w-[500px] rounded-full border border-white/5" />
        <div className="absolute -left-[8%] -top-[18%] h-[350px] w-[350px] rounded-full border border-white/5" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
            Cabinet Dentaire
          </span>
          <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-display text-3xl font-bold text-white md:text-4xl">{t("title")}</h2>
        <p className="mt-4 text-stone-300">{t("subtitle")}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white px-8 py-3.5 text-center text-[11px] font-semibold uppercase tracking-widest text-brand-900 transition hover:bg-gold-100 sm:w-auto"
          >
            {t("book")}
          </a>
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full border border-white/30 px-8 py-3.5 text-center text-[11px] font-semibold uppercase tracking-widest text-white transition hover:border-white/70 hover:bg-white/10 sm:w-auto"
          >
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
