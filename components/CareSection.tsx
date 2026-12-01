"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const cares = [
  { id: "implant", src: "/photos/clinic.jpg" },
  { id: "whitening", src: "/photos/whitening.jpg" },
  { id: "cleaning", src: "/photos/cleaning.jpg" },
  { id: "aesthetic", src: "/photos/aesthetic.jpg" },
] as const;

export function CareSection() {
  const t = useTranslations("visual");

  return (
    <section className="bg-brand-900 text-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-xl text-start">
          <h2 className="font-display text-5xl leading-none text-cream md:text-6xl">
            {t("servicesTitle")}
          </h2>
          <p className="mt-4 text-cream/70">{t("servicesLead")}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cares.map((care) => (
            <Link
              key={care.id}
              href="/services"
              className="group relative block aspect-[3/4] overflow-hidden"
            >
              <Image
                src={care.src}
                alt={t(`alt.${care.id}`)}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
              <span className="absolute bottom-5 start-5 font-display text-3xl text-cream">
                {t(`care.${care.id}`)}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-start text-xs tracking-wide text-cream/50">{t("illustration")}</p>
      </div>
    </section>
  );
}
