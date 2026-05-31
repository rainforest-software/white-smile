"use client";

import { useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/business";

export function HeroSection() {
  const t = useTranslations("hero");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-brand-100 px-4 py-1 text-sm font-medium text-brand-700">
            {t("trustBadge")}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 md:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={getWhatsAppUrl(tWa("defaultMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-600 px-8 py-4 text-center font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
            >
              {t("ctaBook")}
            </a>
            <a
              href={getWhatsAppUrl(tWa("defaultMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-brand-600 px-8 py-4 text-center font-semibold text-brand-600 transition hover:bg-brand-50"
            >
              {t("ctaWhatsApp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
