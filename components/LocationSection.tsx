"use client";

import { useTranslations } from "next-intl";
import { BUSINESS, getBusinessName, getFullAddress, type Locale } from "@/lib/business";

export function LocationSection({ locale }: { locale: Locale }) {
  const t = useTranslations("location");

  return (
    <section className="bg-brand-950 py-16 text-white md:py-20" id="location">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
            Localisation
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">{t("title")}</h2>
        <p className="mt-2 text-stone-400">{t("subtitle")}</p>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-stone-400">
          {t("description")}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <address className="not-italic">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              {getBusinessName(locale)}
            </p>
            <p className="mt-3 text-stone-300">{getFullAddress(locale)}</p>
            <p className="mt-2 text-stone-300">{BUSINESS.phoneDisplay}</p>
            <p className="mt-1 text-xs text-stone-500">{BUSINESS.practitioner}</p>
            <a
              href={BUSINESS.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex border border-gold-500/50 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-gold-400 transition hover:border-gold-400 hover:text-gold-300"
            >
              {t("directions")}
            </a>
          </address>

          <div className="overflow-hidden border border-white/10">
            <iframe
              title="White Smile Dental Clinic — 11 Wyndham Deedes St, Jérusalem"
              src="https://maps.google.com/maps?q=White+Smile+Dental+Clinic,+11+Wyndham+Deedes+St,+Jerusalem&z=17&output=embed"
              className="h-64 w-full border-0 lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <p className="mt-8 text-xs text-stone-600">{t("keywords")}</p>
      </div>
    </section>
  );
}
