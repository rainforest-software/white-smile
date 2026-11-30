import { BUSINESS, type Locale } from "@/lib/business";

export function JsonLd({ locale }: { locale: Locale }) {
  const name = locale === "he" ? BUSINESS.nameHe : BUSINESS.nameFr;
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
      BUSINESS.gbpName,
    ],
    description,
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    priceRange: BUSINESS.priceRange,
    image: `${BUSINESS.url}/og-image.jpg`,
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
              ? "מרפאת שיניים במושבה הגרמנית, ירושלים"
              : "Cabinet dentaire à la Mochava Guermanit, Jérusalem",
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
      "teeth whitening",
      "blanchiment dentaire",
      "blanchiment des dents",
      "הלבנת שיניים",
      "dental cleaning",
      "netoyage dentaire",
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
