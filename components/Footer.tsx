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
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">{getBusinessName(locale)}</p>
          <p className="mt-2 text-sm">{t("tagline")}</p>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">{t("nap")}</p>
          <a
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-brand-400 hover:text-white"
          >
            @{BUSINESS.instagramHandle}
          </a>
        </div>

        <div>
          <p className="font-semibold text-white">{tNav("contact")}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{getFullAddress(locale)}</li>
            <li>
              <a href={getTelUrl()} className="hover:text-white">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>{BUSINESS.appointmentNote[locale]}</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">{tNav("home")}</Link></li>
            <li><Link href="/services" className="hover:text-white">{tNav("services")}</Link></li>
            <li><Link href="/pricing" className="hover:text-white">{tNav("pricing")}</Link></li>
            <li><Link href="/about-business" className="hover:text-white">{tNav("about")}</Link></li>
            <li><Link href="/contact" className="hover:text-white">{tNav("contact")}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {getBusinessName(locale)}. {t("rights")}
      </div>
    </footer>
  );
}
