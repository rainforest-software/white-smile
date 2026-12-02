import { routing } from "@/i18n/routing";
import { BUSINESS, type Locale } from "@/lib/business";
import { absoluteLocaleUrl, absoluteMirrorUrl, PAGE_PATHS, type PageKey } from "@/lib/seo";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import he from "@/messages/he.json";

const catalogs = { fr, en, he } as const;

export const CITATION_PAGES = ["home", "services", "pricing", "contact", "about"] as const satisfies readonly PageKey[];

export type CitationPair = {
  question: string;
  answer: string;
};

export type CareAnchorId = "implantology" | "whitening" | "cleaning" | "aesthetic";

export type CitationAnchor = CitationPair & {
  id: CareAnchorId;
};

export type PageCitation = {
  page: PageKey;
  title: string;
  shortAnswer: string;
  pairs: CitationPair[];
  anchors: CitationAnchor[];
  htmlUrl: string;
  mirrorUrl: string;
};

export function joinParts(parts: readonly string[]): string {
  return parts.join(" ");
}

function publishedFaq(locale: Locale): CitationPair[] {
  return catalogs[locale].faq.items.map((item) => ({
    question: item.q,
    answer: item.a,
  }));
}

function onQuote(name: string, label: string): string {
  return `${name} : ${label}`;
}

export function publishedSection(locale: Locale, section: "who" | "authority"): string {
  const block = catalogs[locale].aboutPage[section];
  return joinParts([block.lead, block.rest]);
}

export function getPageCitation(locale: Locale, page: PageKey): PageCitation {
  const copy = catalogs[locale];
  const faq = publishedFaq(locale);
  const htmlUrl = absoluteLocaleUrl(locale, PAGE_PATHS[page]);
  const mirrorUrl = absoluteMirrorUrl(locale, page);
  const base = { page, htmlUrl, mirrorUrl, anchors: [] as CitationAnchor[] };

  if (page === "home") {
    return {
      ...base,
      title: copy.visual.heroTitle,
      shortAnswer: joinParts([copy.citation.homeLead, faq[2].answer]),
      pairs: faq,
    };
  }

  if (page === "services") {
    const anchors: CitationAnchor[] = [
      {
        id: "implantology",
        question: copy.citation.services.implantology,
        answer: copy.servicesPage.implantology.text,
      },
      {
        id: "whitening",
        question: copy.citation.services.whitening,
        answer: copy.servicesPage.duration.text,
      },
      {
        id: "cleaning",
        question: copy.citation.services.cleaning,
        answer: copy.servicesPage.cleaning.text,
      },
      {
        id: "aesthetic",
        question: copy.citation.services.aesthetic,
        answer: copy.servicesPage.aesthetic.text,
      },
    ];
    return {
      ...base,
      title: copy.visual.pages.services,
      shortAnswer: copy.citation.servicesLead,
      pairs: anchors.map(({ question, answer }) => ({ question, answer })),
      anchors,
    };
  }

  if (page === "pricing") {
    const laser = copy.pricingPage.packages.laser;
    const kit = copy.pricingPage.packages.maintenance;
    const formulas = `${onQuote(laser.name, laser.price)}. ${onQuote(kit.name, kit.price)}.`;
    const pairs: CitationPair[] = [
      { question: copy.citation.pricing.formulas, answer: formulas },
      { question: copy.citation.pricing.consultation, answer: copy.pricingPage.consultation },
    ];
    return {
      ...base,
      title: copy.visual.pages.pricing,
      shortAnswer: joinParts([formulas, copy.pricingPage.consultation]),
      pairs,
    };
  }

  if (page === "about") {
    const who = copy.aboutPage.who.lead;
    const whom = copy.aboutPage.authority.lead;
    return {
      ...base,
      title: copy.visual.pages.about,
      shortAnswer: joinParts([who, whom]),
      pairs: [
        { question: copy.citation.about.who, answer: who },
        { question: copy.citation.about.whom, answer: whom },
      ],
    };
  }

  return {
    ...base,
    title: copy.visual.pages.contact,
    shortAnswer: joinParts([faq[2].answer, faq[0].answer]),
    pairs: [
      { question: copy.citation.contact.reach, answer: faq[2].answer },
      { question: faq[0].question, answer: faq[0].answer },
    ],
  };
}

export function formatMirror(citation: PageCitation): string {
  const lines = [citation.title, "", citation.shortAnswer, ""];
  for (const pair of citation.pairs) {
    lines.push(pair.question, pair.answer, "");
  }
  lines.push(citation.htmlUrl, "");
  return lines.join("\n");
}

export function formatLlmsTxt(): string {
  const serviceLines = BUSINESS.services.flatMap((service) => [
    `- ${service.nameFr} / ${service.nameEn} / ${service.nameHe}`,
    `  fr: ${service.descriptionFr}`,
    `  en: ${service.descriptionEn}`,
    `  he: ${service.descriptionHe}`,
  ]);

  const citations = routing.locales.flatMap((locale) =>
    CITATION_PAGES.map((page) => getPageCitation(locale, page))
  );

  const pageLines = citations.map((citation) => `- ${citation.htmlUrl}`);

  const detailLines = citations.flatMap((citation) => {
    const lines = [
      `## ${citation.htmlUrl}`,
      citation.shortAnswer,
      ...citation.pairs.flatMap((pair) => [pair.question, pair.answer]),
      `html: ${citation.htmlUrl}`,
      `mirror: ${citation.mirrorUrl}`,
    ];
    for (const anchor of citation.anchors) {
      lines.push(`${citation.htmlUrl}#${anchor.id}`, anchor.answer);
    }
    lines.push("");
    return lines;
  });

  return [
    `# ${BUSINESS.gbpName}`,
    `url: ${BUSINESS.url}`,
    `languages: ${routing.locales.join(", ")}`,
    `telephone: ${BUSINESS.phone}`,
    `street: ${BUSINESS.address.street}`,
    `locality: ${BUSINESS.address.city}`,
    `country: ${BUSINESS.address.country}`,
    `latitude: ${BUSINESS.geo.latitude}`,
    `longitude: ${BUSINESS.geo.longitude}`,
    "",
    "services:",
    ...serviceLines,
    "",
    "pages:",
    ...pageLines,
    "",
    ...detailLines,
  ].join("\n");
}
