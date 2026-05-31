import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { TrustSection } from "@/components/TrustSection";
import { LocationSection } from "@/components/LocationSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { CTASection } from "@/components/CTASection";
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

  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <CTASection />
      <BeforeAfterSection />
      <TrustSection />
      <LocationSection locale={locale as Locale} />
      <ReviewsSection />
      <CTASection />
    </>
  );
}
