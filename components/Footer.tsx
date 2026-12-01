"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  BUSINESS,
  getBusinessName,
  getFullAddress,
  getTelUrl,
  type Locale,
} from "@/lib/business";

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer className="bg-brand-950 text-stone-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div className="text-start">
          <p className="font-display text-2xl tracking-[0.14em] text-cream">
            {getBusinessName(locale)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">{t("tagline")}</p>
          <a
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs tracking-wide text-gold-500 transition hover:text-gold-300"
          >
            @{BUSINESS.instagramHandle}
          </a>
        </div>

        <div className="text-start">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-cream">
            {tNav("contact")}
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="text-stone-300">{getFullAddress(locale)}</li>
            <li>
              <a href={getTelUrl()} className="text-cream transition hover:text-gold-300">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="text-xs text-stone-500">{BUSINESS.appointmentNote[locale]}</li>
          </ul>
        </div>

        <div className="text-start">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-cream">
            {tNav("home")}
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/" className="text-stone-300 transition hover:text-cream">{tNav("home")}</Link></li>
            <li><Link href="/services" className="text-stone-300 transition hover:text-cream">{tNav("services")}</Link></li>
            <li><Link href="/pricing" className="text-stone-300 transition hover:text-cream">{tNav("pricing")}</Link></li>
            <li><Link href="/about-business" className="text-stone-300 transition hover:text-cream">{tNav("about")}</Link></li>
            <li><Link href="/contact" className="text-stone-300 transition hover:text-cream">{tNav("contact")}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {getBusinessName(locale)}. {t("rights")}
      </div>
    </footer>
  );
}
