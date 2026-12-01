"use client";

import { useTranslations } from "next-intl";
import { BUSINESS, getBusinessName, getFullAddress, type Locale } from "@/lib/business";

export function LocationSection({ locale }: { locale: Locale }) {
  const t = useTranslations("location");
  const faq = useTranslations("faq");

  return (
    <section className="bg-brand-950 py-16 text-cream md:py-24" id="location">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-start font-display text-5xl leading-none text-cream md:text-6xl">
          {faq("items.0.q")}
        </h2>
        <p className="mt-4 max-w-2xl text-start text-base leading-relaxed text-cream/85">
          {faq("items.0.a")}
        </p>
        <p className="mt-4 text-start text-cream/70">{t("subtitle")}</p>
        <p className="mt-5 max-w-2xl text-start text-sm leading-relaxed text-cream/60">
          {t("description")}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <address className="text-start not-italic">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              {getBusinessName(locale)}
            </p>
            <p className="mt-3 text-cream/85">{getFullAddress(locale)}</p>
            <p className="mt-2 text-cream/85">{BUSINESS.phoneDisplay}</p>
            <p className="mt-1 text-sm text-cream/60">
              {locale === "he" ? BUSINESS.practitionerHe : BUSINESS.practitioner}
            </p>
            <a
              href={BUSINESS.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex border border-gold-500 px-6 py-2.5 font-ui text-sm tracking-[0.14em] text-gold-400 transition hover:bg-gold-500 hover:text-brand-950"
            >
              {t("directions")}
            </a>
          </address>

          <div className="overflow-hidden border border-white/10">
            <iframe
              title={`${getBusinessName(locale)} — ${getFullAddress(locale)}`}
              src="https://maps.google.com/maps?q=White+Smile+Dental+Clinic,+11+Wyndham+Deedes+St,+Jerusalem&z=17&output=embed"
              className="h-64 w-full border-0 lg:h-full lg:min-h-64"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
