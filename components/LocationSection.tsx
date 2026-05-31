"use client";

import { useTranslations } from "next-intl";
import { BUSINESS, getBusinessName, getFullAddress, type Locale } from "@/lib/business";

export function LocationSection({ locale }: { locale: Locale }) {
  const t = useTranslations("location");

  return (
    <section className="bg-slate-900 py-16 text-white md:py-20" id="location">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold md:text-4xl">{t("title")}</h2>
        <p className="mt-2 text-lg text-slate-300">{t("subtitle")}</p>
        <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">
          {t("description")}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <address className="not-italic">
            <p className="font-semibold text-white">{getBusinessName(locale)}</p>
            <p className="mt-2 text-slate-300">{getFullAddress(locale)}</p>
            <p className="mt-2 text-slate-300">{BUSINESS.phoneDisplay}</p>
            <p className="mt-1 text-sm text-slate-400">{BUSINESS.practitioner}</p>
            <a
              href={BUSINESS.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold transition hover:bg-brand-500"
            >
              {t("directions")}
            </a>
          </address>

          <div className="overflow-hidden rounded-2xl bg-slate-800">
            <iframe
              title="Cabinet dentaire Mochava Guermanit Jerusalem"
              src={`https://maps.google.com/maps?q=${BUSINESS.geo.latitude},${BUSINESS.geo.longitude}&z=15&output=embed`}
              className="h-64 w-full border-0 lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-400">{t("keywords")}</p>
      </div>
    </section>
  );
}
