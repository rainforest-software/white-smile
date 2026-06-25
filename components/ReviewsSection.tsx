"use client";

import { useTranslations } from "next-intl";

type ReviewItem = { name: string; text: string; rating: number };

export function ReviewsSection() {
  const t = useTranslations("reviews");
  const items = t.raw("items") as ReviewItem[];

  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">Témoignages</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand-900 md:text-4xl">
            {t("title")}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <blockquote
              key={item.name}
              className="relative flex flex-col border border-stone-200 bg-white p-8"
            >
              {/* Opening quote mark */}
              <span className="absolute right-6 top-5 font-display text-6xl leading-none text-stone-100 select-none" aria-hidden="true">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-0.5" aria-label={`${item.rating} étoiles`}>
                {Array.from({ length: item.rating }).map((_, star) => (
                  <svg key={star} className="h-4 w-4 text-gold-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review text */}
              <p className="relative z-10 mt-4 grow text-stone-600 leading-relaxed">&ldquo;{item.text}&rdquo;</p>

              {/* Divider + Author */}
              <div className="mt-6 border-t border-stone-100 pt-5">
                <footer className="text-[11px] font-semibold uppercase tracking-widest text-brand-900">
                  {item.name}
                </footer>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
