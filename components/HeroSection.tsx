"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/lib/business";

export function HeroSection({ answer }: { answer: string }) {
  const t = useTranslations("visual");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="relative flex min-h-[calc(100dvh-4.25rem)] items-end overflow-hidden bg-brand-950 md:grid md:min-h-[calc(100dvh-4.5rem)] md:grid-cols-2 md:items-center">
      <div className="absolute inset-0 md:relative md:col-start-2 md:row-start-1 md:h-full md:min-h-[calc(100dvh-4.5rem)]">
        <Image
          src="/photos/hero.jpg"
          alt={t("alt.hero")}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="hero-photo object-cover object-[center_18%] md:object-[72%_10%]"
        />
      </div>
      <div className="hero-scrim absolute inset-0 md:hidden" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col px-4 pb-24 pt-12 text-start md:col-start-1 md:row-start-1 md:px-10 md:py-20 lg:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
          {t("eyebrow")}
        </p>
        <h1 className="hero-reveal mt-4 max-w-[10.2ch] font-display text-[clamp(2.75rem,5.15vw,5.35rem)] leading-[0.9] text-cream">
          {t("heroTitle")}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg">
          {answer}
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/75">{t("heroSentence")}</p>
        <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href={getWhatsAppUrl(tWa("defaultMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-gold-500 px-7 py-3.5 font-ui text-sm tracking-[0.16em] text-brand-950 transition hover:bg-gold-400"
          >
            {t("ctaWhatsapp")}
          </a>
          <Link
            href="/about-business"
            className="font-ui text-sm tracking-[0.16em] text-cream underline decoration-gold-500 underline-offset-8 transition hover:text-gold-300"
          >
            {t("ctaAbout")}
          </Link>
        </div>
        <p className="mt-8 text-[11px] tracking-wide text-cream/60">{t("illustration")}</p>
      </div>
    </section>
  );
}
