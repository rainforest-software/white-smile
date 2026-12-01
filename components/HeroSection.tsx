"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/lib/business";

export function HeroSection() {
  const t = useTranslations("visual");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="relative flex min-h-[calc(100dvh-4.25rem)] items-end overflow-hidden bg-brand-950 md:items-center">
      <Image
        src="/photos/hero.jpg"
        alt={t("alt.hero")}
        fill
        priority
        sizes="100vw"
        className="hero-photo object-cover"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-4 pb-24 pt-12 text-start md:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
          {t("eyebrow")}
        </p>
        <h1 className="hero-reveal mt-4 max-w-[10.2ch] font-display text-[clamp(2.75rem,5.15vw,5.35rem)] leading-[0.9] text-cream">
          {t("heroTitle")}
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-cream/85 md:text-lg">
          {t("heroSentence")}
        </p>
        <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-gold-500 px-7 py-3.5 font-display text-sm tracking-[0.16em] text-brand-950 transition hover:bg-gold-400"
          >
            {t("ctaWhatsapp")}
          </a>
          <Link
            href="/about-business"
            className="font-display text-sm tracking-[0.16em] text-cream underline decoration-gold-500 underline-offset-8 transition hover:text-gold-300"
          >
            {t("ctaAbout")}
          </Link>
        </div>
        <p className="mt-8 text-[11px] tracking-wide text-cream/60">{t("illustration")}</p>
      </div>
    </section>
  );
}
