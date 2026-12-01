"use client";

import { useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/business";

export function CTASection() {
  const t = useTranslations("cta");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="bg-brand-900 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="max-w-3xl font-display text-5xl leading-[0.9] text-cream md:text-7xl">
          {t("title")}
        </h2>
        <p className="mt-5 max-w-lg text-cream/75">{t("subtitle")}</p>
        <a
          href={getWhatsAppUrl(tWa("defaultMessage"))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex bg-gold-500 px-7 py-3.5 font-display text-sm tracking-[0.16em] text-brand-950 transition hover:bg-gold-400"
        >
          {t("book")}
        </a>
      </div>
    </section>
  );
}
