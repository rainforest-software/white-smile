import { getTranslations, setRequestLocale } from "next-intl/server";
import { CTASection } from "@/components/CTASection";
import { ContactForm } from "@/components/ContactForm";
import { FaqSection } from "@/components/FaqSection";
import { PageBanner } from "@/components/PageBanner";
import { getPageCitation } from "@/lib/citations";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "contact");
};

export { getStaticParams as generateStaticParams };

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const visual = await getTranslations("visual");
  const faq = await getTranslations("faq");
  const citation = getPageCitation(locale as Locale, "contact");

  return (
    <>
      <PageBanner
        title={visual("pages.contact")}
        subtitle={citation.shortAnswer}
        alt={visual("alt.hero")}
        caption={visual("illustration")}
      />
      <FaqSection title={faq("title")} items={citation.pairs} />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <ContactForm locale={locale as Locale} />
      </div>
      <CTASection />
    </>
  );
}
