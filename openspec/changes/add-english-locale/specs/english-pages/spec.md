# Spec Delta

## Purpose

Serve a fluent English version of the public clinic site, with the same pages and facts as the French site, without changing the French or Hebrew experience.

## ADDED Requirements

### Requirement: English pages use the en prefix
The site SHALL serve the home, services, pricing, contact, and about pages in English at `/en/`, `/en/services/`, `/en/pricing/`, `/en/contact/`, and `/en/about-business/`, each with a trailing slash. The document language SHALL be `en` and the direction SHALL be left to right.

#### Scenario: English home
- **WHEN** a visitor opens `/en/`
- **THEN** the page is in English, the document language is `en`, and the direction is left to right

#### Scenario: English services page
- **WHEN** a visitor opens `/en/services/`
- **THEN** the services page is in English and the URL ends with a trailing slash

### Requirement: Language switch keeps the current page
The language switcher SHALL offer French, English, and Hebrew, with English labeled `EN` between French and Hebrew. Choosing English from another locale SHALL open the same path under `/en/`.

#### Scenario: Switch from French services
- **WHEN** a visitor on `/fr/services/` chooses English
- **THEN** the browser opens `/en/services/`

#### Scenario: Switch from English contact
- **WHEN** a visitor on `/en/contact/` chooses Hebrew
- **THEN** the browser opens `/he/contact/`

### Requirement: English interface has no French UI strings
Navigation, buttons, form labels, headings, and metadata titles on English pages SHALL be English. Proper nouns, the street `11 Wyndham Deedes St`, the phone `054-2064625`, and the Instagram handle `@_white___smile_` MAY stay as published.

#### Scenario: Navigation labels
- **WHEN** a visitor opens `/en/`
- **THEN** the navigation labels are English and do not include `Accueil`, `Soins`, or `Tarifs`

### Requirement: English copy keeps the published facts
English text SHALL be natural clinical English covering every user-facing French string. It SHALL keep the name Dr Chiche, the name White Smile, the street, the phone, the Instagram handle, and the three testimonial authors and ratings. It SHALL NOT add opening hours, a postal code, a diploma, a license number, or a numeric price.

#### Scenario: Booking phone is unchanged
- **WHEN** the English home or contact page explains how to book
- **THEN** it shows `054-2064625` and does not show another number

#### Scenario: Whitening prices stay on request
- **WHEN** the English pricing page names the two whitening options
- **THEN** both are offered on request and no shekel amount appears

#### Scenario: Testimonials stay the same three
- **WHEN** the English home shows patient testimonials
- **THEN** the authors are Sarah M., David L., and Rachel K., each with the existing rating, in English

### Requirement: Place names use established English
English pages SHALL call the city Jerusalem, the country Israel, and the neighborhood the German Colony. The street SHALL remain `11 Wyndham Deedes St`.

#### Scenario: Visible address
- **WHEN** an English page states where the clinic is
- **THEN** the address includes `11 Wyndham Deedes St`, the German Colony, and Jerusalem

### Requirement: Audience line is written for English speakers
The about-page sentence that welcomes French-speaking patients in French SHALL, in English, welcome Jerusalem residents, visitors, and English-speaking patients. It SHALL NOT present French-speaking patients as that English audience.

#### Scenario: About audience
- **WHEN** a visitor reads who the English about page is for
- **THEN** the text welcomes English-speaking patients and does not welcome French-speaking patients in their place

### Requirement: French and Hebrew stay as published
Adding English SHALL NOT change French or Hebrew copy, URLs, or direction. Hebrew pages SHALL remain right to left. French SHALL remain the default locale.

#### Scenario: French home stays French
- **WHEN** a visitor opens `/fr/`
- **THEN** the visible copy is the existing French catalog and the document language is `fr`

#### Scenario: Hebrew direction
- **WHEN** a visitor opens `/he/`
- **THEN** the document language is `he` and the direction is right to left

### Requirement: English preference at the root
A request to `/` from a client that prefers English SHALL lead to `/en/`. A request that already names `/fr/` or `/he/` SHALL stay on that locale.

#### Scenario: English preference at the root
- **WHEN** a visitor requests `/` with English as the preferred language
- **THEN** the response leads to `/en/`

#### Scenario: Explicit French URL
- **WHEN** a visitor requests `/fr/`
- **THEN** the response stays on the French home
