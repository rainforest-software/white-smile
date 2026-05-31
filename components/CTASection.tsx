"use client";

import { useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/business";

export function CTASection() {
  const t = useTranslations("cta");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="bg-brand-600 py-16 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{t("title")}</h2>
        <p className="mt-4 text-lg text-brand-100">{t("subtitle")}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-white px-8 py-3 text-center font-semibold text-brand-600 transition hover:bg-brand-50 sm:w-auto"
          >
            {t("book")}
          </a>
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full border-2 border-white px-8 py-3 text-center font-semibold transition hover:bg-white/10 sm:w-auto"
          >
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
