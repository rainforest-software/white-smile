"use client";

import { useTranslations } from "next-intl";
import { getWhatsAppUrl } from "@/lib/business";

export function HeroSection() {
  const t = useTranslations("hero");
  const tWa = useTranslations("whatsapp");

  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-32 lg:py-40">
      {/* Decorative geometric rings */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-[15%] -top-[25%] h-[700px] w-[700px] rounded-full border border-stone-300/30" />
        <div className="absolute -right-[8%] -top-[15%] h-[500px] w-[500px] rounded-full border border-stone-300/20" />
        <div className="absolute right-[18%] bottom-[-5%] h-px w-[1px] origin-top scale-y-0 bg-gradient-to-b from-transparent via-gold-400/50 to-transparent opacity-100" style={{ height: "220px", width: "1px" }} />
        <div className="absolute left-0 top-1/2 h-px w-16 -translate-y-1/2 bg-gradient-to-r from-gold-300/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          {/* Eyebrow label */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
              {t("trustBadge")}
            </span>
          </div>

          {/* Main headline */}
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.1] tracking-tight text-brand-900 md:text-6xl lg:text-7xl">
            {t("title")}
          </h1>

          {/* Decorative separator */}
          <div className="mt-7 flex items-center gap-3">
            <span className="h-px w-12 bg-stone-300" aria-hidden="true" />
          </div>

          {/* Subtitle */}
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-500 md:text-xl">
            {t("subtitle")}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsAppUrl(tWa("defaultMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-brand-900 px-8 py-4 text-[11px] font-semibold uppercase tracking-widest text-white transition hover:bg-brand-800"
            >
              {t("ctaBook")}
            </a>
            <a
              href={getWhatsAppUrl(tWa("defaultMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-stone-300 px-8 py-4 text-[11px] font-semibold uppercase tracking-widest text-brand-900 transition hover:border-brand-900 hover:bg-stone-50"
            >
              {t("ctaWhatsApp")}
            </a>
          </div>

          {/* Trust micro-signal */}
          <div className="mt-10 flex items-center gap-6 border-t border-stone-200 pt-7">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-brand-900">500+</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-stone-400">Patients</p>
            </div>
            <div className="h-8 w-px bg-stone-200" aria-hidden="true" />
            <div className="text-center">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-4 w-4 text-gold-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-stone-400">Avis Google</p>
            </div>
            <div className="h-8 w-px bg-stone-200" aria-hidden="true" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-brand-900">10+</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-stone-400">Années</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
