# Spec Delta

## Purpose

Makes every French and Hebrew page advertise one canonical URL, a unique title and description, and a share image whose declared size matches the file.

## ADDED Requirements

### Requirement: Unique title and description per page
Each indexable page SHALL expose one document title and one meta description in the page locale. The title SHALL be unique among the five pages of that locale and SHALL be at most 60 characters. The description SHALL be unique among those pages and SHALL be at most 160 characters.

#### Scenario: French home and services differ
- **WHEN** `/fr/` and `/fr/services/` are rendered
- **THEN** their document titles differ, their meta descriptions differ, and each title is 60 characters or fewer

#### Scenario: Hebrew pages stay in Hebrew
- **WHEN** `/he/` is rendered
- **THEN** the document title and meta description are Hebrew and the title is 60 characters or fewer

### Requirement: No keyword meta tag
Indexable pages SHALL NOT emit a `keywords` meta tag.

#### Scenario: French home has no keywords tag
- **WHEN** `/fr/` is rendered
- **THEN** the document contains no meta element named `keywords`

### Requirement: Canonical URL is the trailing-slash URL
Each indexable page SHALL declare a canonical URL on the configured site host, with a trailing slash, for that locale and path. The same document SHALL declare `hreflang` alternates for `fr`, `he`, and `x-default`. `x-default` SHALL point at the French URL of the same path.

#### Scenario: French services canonical
- **WHEN** `/fr/services/` is rendered
- **THEN** the canonical href is the absolute French services URL ending in `/fr/services/` and the alternates include `fr`, `he`, and `x-default`

#### Scenario: Unslashed path redirects
- **WHEN** a client requests `/fr/services` without a trailing slash
- **THEN** the response redirects to `/fr/services/`

### Requirement: Sitemap lists the canonical URLs
The sitemap SHALL list both locales of `/`, `/services`, `/pricing`, `/contact`, and `/about-business`. Every `loc` and every `xhtml:link` SHALL be the trailing-slash canonical URL, including an `x-default` alternate to the French URL. `lastmod` SHALL NOT be the clock time of the request.

#### Scenario: Services entries match the canonical
- **WHEN** `/sitemap.xml` is fetched
- **THEN** it contains `https://white-smile-tau.vercel.app/fr/services/` and `https://white-smile-tau.vercel.app/he/services/`, each with `fr`, `he`, and `x-default` alternates, and it does not list those paths without a trailing slash

### Requirement: Robots allow public pages and name the sitemap
`/robots.txt` SHALL allow `/`, SHALL disallow `/api/`, SHALL NOT disallow `/fr` or `/he`, and SHALL advertise the sitemap on the same host. It SHALL NOT disallow GPTBot, Google-Extended, PerplexityBot, or ClaudeBot.

#### Scenario: Robots document
- **WHEN** `/robots.txt` is fetched
- **THEN** it allows `/`, disallows `/api/`, and its sitemap URL is `https://white-smile-tau.vercel.app/sitemap.xml`

### Requirement: Share image matches its declared size
Each indexable page SHALL declare an Open Graph image and a Twitter large-card image at an absolute URL on the site host. The image file SHALL be 1200 by 630 pixels, and the declared width and height SHALL be 1200 and 630. The image SHALL NOT be a photograph of a person from the stock photo set.

#### Scenario: Declared size matches the file
- **WHEN** `/fr/` is rendered
- **THEN** `og:image` points at a site image whose pixel size is 1200 by 630 and `og:image:width` and `og:image:height` are 1200 and 630

### Requirement: Text paints before webfonts finish
Public pages SHALL show fallback text immediately and swap to the webfont when it loads. They SHALL NOT hide text until the webfont download completes.

#### Scenario: Font display is swap
- **WHEN** the French or Hebrew layout loads its webfonts
- **THEN** those fonts use `display: swap`
