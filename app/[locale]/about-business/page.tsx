import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";
import { PageBanner } from "@/components/PageBanner";
import { getPageCitation, publishedSection } from "@/lib/citations";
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
  const visual = await getTranslations("visual");
  const faq = await getTranslations("faq");
  const localeKey = locale as Locale;
  const citation = getPageCitation(localeKey, "about");

  return (
    <>
      <PageBanner
        title={visual("pages.about")}
        subtitle={citation.shortAnswer}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <article className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        {sections.map((section) => (
          <section key={section} className="mt-12 border-t border-brand-900/10 pt-10 first:mt-0 first:border-t-0 first:pt-0">
            <h2 className="text-start font-display text-4xl text-brand-900 md:text-5xl">
              {t(`${section}.title`)}
            </h2>
            <p className="mt-4 text-start leading-relaxed text-stone-600">
              {section === "who" || section === "authority"
                ? publishedSection(localeKey, section)
                : t(`${section}.text`)}
            </p>
          </section>
        ))}
      </article>
      <LocationSection locale={localeKey} />
      <FaqSection title={faq("title")} items={citation.pairs} />
      <CTASection />
    </>
  );
}
