"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getTelUrl, getWhatsAppUrl } from "@/lib/business";

const navLinks = [
  { href: "/", key: "home" as const },
  { href: "/services", key: "services" as const },
  { href: "/pricing", key: "pricing" as const },
  { href: "/about-business", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const tWa = useTranslations("whatsapp");
  const [open, setOpen] = useState(false);
  const whatsappHref = getWhatsAppUrl(tWa("defaultMessage"));

  return (
    <header className="sticky top-0 z-40 bg-brand-950 text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-gold-500 font-display text-lg text-brand-950">
            W
          </span>
          <span className="font-display text-2xl tracking-wide text-cream">
            White Smile
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label={t("ariaMain")}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-gold-400"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <a
            href={getTelUrl()}
            className="font-ui text-sm tracking-[0.14em] text-cream transition hover:text-gold-300"
          >
            {t("call")}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 px-4 py-2 font-ui text-sm tracking-[0.14em] text-brand-950 transition hover:bg-gold-400"
          >
            {t("whatsapp")}
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-cream md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? t("close") : t("menu")}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-brand-950 px-4 py-5 md:hidden" aria-label={t("ariaMobile")}>
          <div className="flex flex-col gap-4 pb-24">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wider text-cream"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-4">
              <LanguageSwitcher />
            </div>
            <div className="flex gap-2 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gold-500 py-2.5 text-center font-ui text-sm tracking-wider text-brand-950"
              >
                {t("whatsapp")}
              </a>
              <a
                href={getTelUrl()}
                className="flex-1 border border-cream/40 py-2.5 text-center font-ui text-sm tracking-wider text-cream"
              >
                {t("call")}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
