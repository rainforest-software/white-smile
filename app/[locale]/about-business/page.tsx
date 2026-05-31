import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { LocationSection } from "@/components/LocationSection";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "about");
};

export { getStaticParams as generateStaticParams };

const sections = ["who", "where", "what", "why", "authority"] as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");

  return (
    <>
      <article className="mx-auto max-w-4xl px-4 py-16 md:py-20">
        <h1 className="text-4xl font-bold text-slate-900">{t("title")}</h1>

        {sections.map((section) => (
          <section key={section} className="mt-12">
            <h2 className="text-2xl font-semibold text-slate-900">
              {t(`${section}.title`)}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {t(`${section}.text`)}
            </p>
          </section>
        ))}
      </article>
      <LocationSection locale={locale as Locale} />
      <CTASection />
    </>
  );
}
