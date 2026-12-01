# Spec Delta

## Purpose

Publishes the same citable answers in llms.txt and in a plain-text mirror of each page, with the canonical URL, the published identity, and no invented date.

## ADDED Requirements

### Requirement: llms.txt repeats each page answer and its canonical URL
`/llms.txt` SHALL be `text/plain` and SHALL include, for `/fr/` and `/he/` and for services, pricing, contact, and about-business in both locales, that page's short answer and its canonical HTML URL. Each canonical URL SHALL use `https://white-smile-tau.vercel.app` and SHALL end with a trailing slash. The five homepage questions and answers SHALL appear as published on the homepage, next to that locale's home canonical URL.

#### Scenario: French home answer and canonical are in llms.txt
- **WHEN** `/llms.txt` is fetched
- **THEN** the body contains `Où se trouve le cabinet à Jérusalem ?`, `White Smile Dental Clinic, 11 Wyndham Deedes St, colonie allemande (Mochava Guermanit), Jérusalem.`, and `https://white-smile-tau.vercel.app/fr/`

#### Scenario: Hebrew home answer and canonical are in llms.txt
- **WHEN** `/llms.txt` is fetched
- **THEN** the body contains `איפה המרפאה בירושלים?`, `White Smile Dental Clinic, וינדהם דידס 11, המושבה הגרמנית, ירושלים.`, and `https://white-smile-tau.vercel.app/he/`

#### Scenario: Interior canonicals keep the trailing slash
- **WHEN** `/llms.txt` is fetched
- **THEN** it contains `https://white-smile-tau.vercel.app/fr/services/`, `https://white-smile-tau.vercel.app/fr/pricing/`, `https://white-smile-tau.vercel.app/fr/contact/`, `https://white-smile-tau.vercel.app/fr/about-business/`, and the same four paths under `/he/`, each with the trailing slash

### Requirement: Implantology and whitening have different citation URLs
`/llms.txt` SHALL cite implantology and whitening at different fragments of the services canonical URL. The sentence attached to each fragment SHALL be the visible paragraph of that section.

#### Scenario: French care citations do not share a sentence
- **WHEN** `/llms.txt` is fetched and `/fr/services/` is rendered
- **THEN** the file contains `https://white-smile-tau.vercel.app/fr/services/#implantology` and `https://white-smile-tau.vercel.app/fr/services/#whitening`, and the sentence it attaches to each fragment equals that section's paragraph

#### Scenario: Hebrew care citations use the same fragments
- **WHEN** `/llms.txt` is fetched and `/he/services/` is rendered
- **THEN** the file contains `https://white-smile-tau.vercel.app/he/services/#implantology` and `https://white-smile-tau.vercel.app/he/services/#whitening` with the Hebrew paragraph of each section

### Requirement: Each page has a plain-text mirror
For each public HTML page and each locale, the site SHALL serve a `text/plain` mirror listed in `/llms.txt`. The mirror SHALL contain the page title, the short answer, that page's questions and answers, and the canonical HTML URL. Those strings SHALL be the ones rendered on the HTML page. The mirror URL SHALL be on the same host, SHALL end with a trailing slash, and SHALL NOT be the HTML canonical URL.

#### Scenario: French services mirror matches the page
- **WHEN** `/llms.txt` is fetched
- **THEN** it lists a plain-text URL for the French services page, and that URL's body contains the French services short answer, the `#implantology` paragraph, the `#whitening` paragraph, and `https://white-smile-tau.vercel.app/fr/services/`

#### Scenario: Hebrew contact mirror matches the page
- **WHEN** `/llms.txt` is fetched
- **THEN** it lists a plain-text URL for the Hebrew contact page, and that URL's body contains the Hebrew contact short answer and `https://white-smile-tau.vercel.app/he/contact/`

### Requirement: Citation files use the published identity only
`/llms.txt` and the mirrors SHALL name Dr Chiche, the phone `+972-54-206-4625` or `054-2064625`, and the street `11 Wyndham Deedes St` or `וינדהם דידס 11`. They SHALL present French and Hebrew as the only site languages. They SHALL NOT add opening hours, a postal code, a rating, a license number, a diploma, or English as a site language.

#### Scenario: llms.txt identity and languages
- **WHEN** `/llms.txt` is fetched
- **THEN** it contains `Dr Chiche`, `+972-54-206-4625`, and `11 Wyndham Deedes St`, states the site languages as French and Hebrew only, and does not contain `openingHours`, `postalCode`, or `AggregateRating`

### Requirement: Clinic person link adds no credential
The clinic JSON-LD MAY name Dr Chiche with the job title already published. It SHALL NOT add opening hours, a postal code, a rating, a Review, a license number, or a diploma.

#### Scenario: Person link adds no new credential
- **WHEN** `/fr/` or `/he/` clinic JSON-LD is read
- **THEN** the person named `Dr Chiche` has a job title of `Chirurgien-dentiste` or `רופא שיניים`, and the entity has no `openingHours`, `postalCode`, `AggregateRating`, `Review`, or license identifier

### Requirement: Testimonials stay out of the citation files
The three existing testimonials SHALL NOT be copied into `/llms.txt` or into a Review.

#### Scenario: Review text is not a citation
- **WHEN** `/llms.txt` is fetched
- **THEN** it does not contain the comment text of Sarah M., David L., or Rachel K.
### Requirement: No invented freshness date
Public pages, clinic JSON-LD, FAQPage JSON-LD, `/llms.txt`, and the mirrors SHALL NOT include `dateModified`, `datePublished`, or a visible updated-on date. The sitemap SHALL NOT gain a `lastmod` taken from the request clock.

#### Scenario: French home has no modified date
- **WHEN** `/fr/` is rendered and `/llms.txt` is fetched
- **THEN** neither body contains `dateModified` or `datePublished`

#### Scenario: Sitemap stays without a request clock
- **WHEN** `/sitemap.xml` is fetched
- **THEN** it contains no `lastmod`

### Requirement: Named answer engines stay allowed
`/robots.txt` SHALL name GPTBot, Google-Extended, PerplexityBot, and ClaudeBot and allow each of them. It SHALL still allow `/`, disallow `/api/`, and SHALL NOT disallow `/fr` or `/he`.

#### Scenario: Named bots are allowed
- **WHEN** `/robots.txt` is fetched
- **THEN** it has an allow rule for GPTBot, Google-Extended, PerplexityBot, and ClaudeBot, allows `/`, disallows `/api/`, and does not disallow `/fr` or `/he`
