# Spec Delta

## Purpose

Make the English pages discoverable with the same canonical, hreflang, and sitemap rules as French and Hebrew, while French remains the default search URL.

## ADDED Requirements

### Requirement: English canonical and hreflang
Each indexable English page SHALL declare one trailing-slash canonical on `https://white-smile-tau.vercel.app` for that path. The same document SHALL declare `hreflang` alternates for `fr`, `he`, `en`, and `x-default`. `x-default` SHALL point at the French URL of the same path.

#### Scenario: English services alternates
- **WHEN** the HTML of `/en/services/` is served
- **THEN** the canonical href is `https://white-smile-tau.vercel.app/en/services/`
- **AND** the alternates include `fr`, `he`, `en`, and `x-default` pointing at `https://white-smile-tau.vercel.app/fr/services/`

### Requirement: French and Hebrew search URLs stay
Adding English SHALL NOT change the French or Hebrew canonical URL of a page. `x-default` SHALL remain the French URL, including on French and Hebrew documents.

#### Scenario: French services canonical
- **WHEN** the HTML of `/fr/services/` is served
- **THEN** the canonical href is `https://white-smile-tau.vercel.app/fr/services/` and `x-default` points at that same French URL

#### Scenario: Hebrew home alternates
- **WHEN** the HTML of `/he/` is served
- **THEN** the alternates include `en` pointing at `https://white-smile-tau.vercel.app/en/` and `x-default` pointing at `https://white-smile-tau.vercel.app/fr/`

### Requirement: Sitemap lists the English pages
The sitemap SHALL list the English home, services, pricing, contact, and about URLs with trailing slashes, together with the existing French and Hebrew URLs. Every entry SHALL include `fr`, `he`, `en`, and `x-default` alternates to the trailing-slash URLs. The sitemap SHALL NOT include `lastmod` or a plain-text mirror URL.

#### Scenario: English services in the sitemap
- **WHEN** `/sitemap.xml` is requested
- **THEN** it contains `https://white-smile-tau.vercel.app/en/services/` with `fr`, `he`, `en`, and `x-default` alternates
- **AND** it does not contain `lastmod` or a URL ending in `.md`

### Requirement: English Open Graph locale
An English page SHALL set the Open Graph locale to `en_US` and the Open Graph URL to that page's canonical URL. The share image SHALL remain the existing White Smile / Jerusalem card.

#### Scenario: English home Open Graph
- **WHEN** metadata for `/en/` is produced
- **THEN** the Open Graph locale is `en_US` and the Open Graph URL is `https://white-smile-tau.vercel.app/en/`

### Requirement: English paths receive the slash redirect
A request for an English page without a trailing slash SHALL redirect to the same path with one trailing slash, as French and Hebrew pages already do.

#### Scenario: Services slash redirect
- **WHEN** a visitor requests `/en/services` without a trailing slash
- **THEN** the response redirects to `/en/services/`
