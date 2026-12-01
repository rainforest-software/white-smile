"use client";

import { useTranslations } from "next-intl";

type ReviewItem = { name: string; text: string; rating: number };

export function ReviewsSection() {
  const t = useTranslations("reviews");
  const visual = useTranslations("visual");
  const items = t.raw("items") as ReviewItem[];

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-start font-display text-5xl leading-none text-brand-900 md:text-6xl">
          {visual("reviewsTitle")}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {items.map((item) => (
            <blockquote key={item.name} className="border-s-2 border-gold-500 ps-5 text-start">
              <p className="text-base leading-relaxed text-brand-900">&ldquo;{item.text}&rdquo;</p>
              <footer className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                {item.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
