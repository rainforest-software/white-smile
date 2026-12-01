import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { PageBanner } from "@/components/PageBanner";
import { getWhatsAppUrl } from "@/lib/business";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "pricing");
};

export { getStaticParams as generateStaticParams };

const packages = [
  { key: "basic" as const, features: 4, popular: false },
  { key: "premium" as const, features: 4, popular: true },
  { key: "ultra" as const, features: 4, popular: false },
];

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricingPage");
  const tWa = await getTranslations("whatsapp");
  const visual = await getTranslations("visual");

  return (
    <>
      <PageBanner
        title={visual("pages.pricing")}
        subtitle={t("subtitle")}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-start text-sm text-gold-700">{t("consultation")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {packages.map(({ key, features, popular }) => (
            <article
              key={key}
              className={`relative flex flex-col border bg-white p-8 ${
                popular ? "border-gold-500" : "border-brand-900/15"
              }`}
            >
              {popular && (
                <span className="mb-4 inline-flex w-fit bg-gold-500 px-3 py-1 font-display text-xs tracking-[0.14em] text-brand-950">
                  {t("popular")}
                </span>
              )}
              <h2 className="font-display text-3xl text-brand-900">
                {t(`packages.${key}.name`)}
              </h2>
              <p className="mt-3 font-display text-2xl text-gold-700">
                {t(`packages.${key}.price`)}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-stone-600">
                {Array.from({ length: features }, (_, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-gold-600" aria-hidden="true">
                      —
                    </span>
                    {t(`packages.${key}.features.${i}`)}
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppUrl(
                  `${tWa("defaultMessage")} — ${t(`packages.${key}.name`)}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block py-3 text-center font-display text-sm tracking-[0.14em] transition ${
                  popular
                    ? "bg-gold-500 text-brand-950 hover:bg-gold-400"
                    : "border border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-cream"
                }`}
              >
                {t("bookPackage")}
              </a>
            </article>
          ))}
        </div>
      </div>
      <CTASection />
    </>
  );
}
