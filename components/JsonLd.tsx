import { BUSINESS, type Locale } from "@/lib/business";

export function JsonLd({ locale }: { locale: Locale }) {
  const name = BUSINESS.gbpName;
  const description = locale === "he" ? BUSINESS.descriptionHe : BUSINESS.description;

  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DentalClinic"],
    "@id": `${BUSINESS.url}/#business`,
    name,
    alternateName: [
      BUSINESS.nameBrand,
      BUSINESS.nameFr,
      BUSINESS.nameHe,
      `@${BUSINESS.instagramHandle}`,
      "Blanchiment dentaire Jérusalem",
    ],
    description,
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    priceRange: BUSINESS.priceRange,
    logo: `${BUSINESS.url}/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      addressCountry: BUSINESS.address.country,
      description: BUSINESS.address.neighborhood,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    employee: {
      "@type": "Person",
      name: BUSINESS.practitioner,
      jobTitle: locale === "he" ? "רופא שיניים" : "Chirurgien-dentiste",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "he" ? "שירותי מרפאת שיניים" : "Services du cabinet dentaire",
      itemListElement: BUSINESS.services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: locale === "he" ? service.nameHe : service.nameFr,
          description:
            locale === "he"
              ? "מרפאת שיניים במושבה הגרמנית, ירושלים. התמחות בהשתלות שיניים."
              : "Cabinet dentaire à la colonie allemande, Jérusalem. Spécialisé en implantologie.",
          areaServed: {
            "@type": "City",
            name: "Jerusalem",
          },
        },
      })),
    },
    sameAs: [
      BUSINESS.social.instagram,
      BUSINESS.social.googleBusiness,
      BUSINESS.social.googleMaps,
    ],
    areaServed: {
      "@type": "City",
      name: "Jerusalem",
    },
    knowsAbout: [
      "implantology",
      "implantologie",
      "השתלות שיניים",
      "teeth whitening",
      "blanchiment dentaire",
      "blanchiment des dents",
      "הלבנת שיניים",
      "dental cleaning",
      "nettoyage dentaire",
      "dental aesthetics",
      "Mochava Guermanit",
      "German Colony Jerusalem",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
