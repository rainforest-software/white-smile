"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getTelUrl, getWhatsAppUrl, BUSINESS } from "@/lib/business";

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

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-brand-900 font-display text-base font-bold text-gold-400">
            W
          </span>
          <div className="leading-none">
            <span className="block text-[13px] font-semibold uppercase tracking-widest text-brand-900">
              White Smile
            </span>
            <span className="hidden text-[10px] tracking-[0.2em] text-stone-400 uppercase sm:block">
              Dental Clinic
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 transition-colors hover:text-brand-900"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <a
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @_white___smile_"
            className="flex h-8 w-8 items-center justify-center text-stone-400 transition hover:text-brand-900"
          >
            <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-brand-900 px-5 py-2 text-[11px] font-semibold uppercase tracking-widest text-brand-900 transition hover:bg-brand-900 hover:text-white"
          >
            {t("whatsapp")}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded p-2 text-stone-600 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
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

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-stone-200 bg-cream px-4 py-5 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wider text-stone-700"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="border-t border-stone-200 pt-4">
              <LanguageSwitcher />
            </div>
            <div className="flex gap-2 pt-1">
              <a
                href={getWhatsAppUrl(tWa("defaultMessage"))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-brand-900 py-2.5 text-center text-sm font-semibold uppercase tracking-wider text-brand-900"
              >
                {t("whatsapp")}
              </a>
              <a
                href={getTelUrl()}
                className="flex-1 bg-brand-900 py-2.5 text-center text-sm font-semibold uppercase tracking-wider text-white"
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
