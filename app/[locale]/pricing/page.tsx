import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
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

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900">{t("title")}</h1>
          <p className="mt-4 text-lg text-slate-600">{t("subtitle")}</p>
          <p className="mt-2 text-sm font-medium text-brand-600">{t("consultation")}</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {packages.map(({ key, features, popular }) => (
            <article
              key={key}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                popular
                  ? "border-brand-600 shadow-lg shadow-brand-600/10"
                  : "border-slate-200"
              }`}
            >
              {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                  {t("popular")}
                </span>
              )}
              <h2 className="text-xl font-bold text-slate-900">
                {t(`packages.${key}.name`)}
              </h2>
              <p className="mt-2 text-3xl font-extrabold text-brand-600">
                {t(`packages.${key}.price`)}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600">
                {Array.from({ length: features }, (_, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-brand-600">✓</span>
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
                className={`mt-8 block rounded-full py-3 text-center font-semibold transition ${
                  popular
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "border-2 border-brand-600 text-brand-600 hover:bg-brand-50"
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
