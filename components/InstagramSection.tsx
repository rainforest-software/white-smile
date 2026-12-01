"use client";

import { useTranslations } from "next-intl";
import { BUSINESS } from "@/lib/business";

export function InstagramSection() {
  const visual = useTranslations("visual");

  return (
    <section className="bg-cream-dark py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 text-start">
        <h2 className="font-display text-5xl leading-none text-brand-900 md:text-6xl">
          {visual("instagramTitle")}
        </h2>
        <p className="mt-5 max-w-lg text-stone-600">{visual("instagramLead")}</p>
        <a
          href={BUSINESS.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex font-display text-sm tracking-[0.16em] text-brand-900 underline decoration-gold-500 underline-offset-8 transition hover:text-gold-700"
        >
          {visual("instagramCta")}
        </a>
      </div>
    </section>
  );
}
