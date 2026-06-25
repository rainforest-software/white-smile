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
        {/* Brand column */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center bg-white/10 font-display text-sm font-bold text-gold-400">
              W
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white">
              {getBusinessName(locale)}
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-stone-500">{t("tagline")}</p>
          <a
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs tracking-wide text-gold-500 transition hover:text-gold-300"
          >
            @{BUSINESS.instagramHandle}
          </a>
        </div>

        {/* Contact column */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white">
            {tNav("contact")}
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="text-stone-400">{getFullAddress(locale)}</li>
            <li>
              <a href={getTelUrl()} className="text-stone-400 transition hover:text-white">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="text-xs text-stone-500">{BUSINESS.appointmentNote[locale]}</li>
          </ul>
        </div>

        {/* Navigation column */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white">Navigation</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/" className="text-stone-400 transition hover:text-white">{tNav("home")}</Link></li>
            <li><Link href="/services" className="text-stone-400 transition hover:text-white">{tNav("services")}</Link></li>
            <li><Link href="/pricing" className="text-stone-400 transition hover:text-white">{tNav("pricing")}</Link></li>
            <li><Link href="/about-business" className="text-stone-400 transition hover:text-white">{tNav("about")}</Link></li>
            <li><Link href="/contact" className="text-stone-400 transition hover:text-white">{tNav("contact")}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-xs text-stone-600">
        © {new Date().getFullYear()} {getBusinessName(locale)}. {t("rights")}
      </div>
    </footer>
  );
}
