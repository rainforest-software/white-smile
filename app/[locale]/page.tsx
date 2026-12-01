import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/HeroSection";
import { CareSection } from "@/components/CareSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { PractitionerSection } from "@/components/PractitionerSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { InstagramSection } from "@/components/InstagramSection";
import { LocationSection } from "@/components/LocationSection";
import { FaqSection } from "@/components/FaqSection";
import { CTASection } from "@/components/CTASection";
import { getPageCitation } from "@/lib/citations";
import { generatePageMetadata, getStaticParams } from "@/lib/seo";
import { type Locale } from "@/lib/business";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  return generatePageMetadata(locale as Locale, "home");
};

export { getStaticParams as generateStaticParams };

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const citation = getPageCitation(locale as Locale, "home");
  const faq = await getTranslations("faq");

  return (
    <>
      <HeroSection answer={citation.shortAnswer} />
      <CareSection />
      <BenefitsSection />
      <PractitionerSection />
      <ReviewsSection />
      <InstagramSection />
      <LocationSection locale={locale as Locale} />
      <FaqSection title={faq("title")} items={citation.pairs} />
      <CTASection />
    </>
  );
}
