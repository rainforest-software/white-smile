# Spec Delta

## Purpose

Let answer engines cite the English clinic pages from the same visible answers, plain-text mirrors, llms.txt, and structured data, without adding facts the site does not already publish.

## ADDED Requirements

### Requirement: English mirrors repeat the visible answers
Each English public page SHALL have a `text/plain` mirror at the same path plus `.md` and a trailing slash. The mirror SHALL contain that page's English title, short answer, question-and-answer pairs, and the canonical HTML URL. A mirror for any other locale SHALL be not found.

#### Scenario: English services mirror
- **WHEN** `/en/services.md/` is requested
- **THEN** the body is English, includes the four care answers, and includes `https://white-smile-tau.vercel.app/en/services/`

#### Scenario: Unsupported locale mirror
- **WHEN** `/de/services.md/` is requested
- **THEN** the response status is not found

### Requirement: English HTML links its mirror
Each English HTML page SHALL advertise its plain-text mirror as a `text/plain` alternate. That link SHALL NOT replace the page canonical.

#### Scenario: Services alternate type
- **WHEN** the HTML of `/en/services/` is served
- **THEN** a `text/plain` alternate points at `https://white-smile-tau.vercel.app/en/services.md/`
- **AND** the canonical remains `https://white-smile-tau.vercel.app/en/services/`

### Requirement: llms.txt includes English
`/llms.txt` SHALL announce `languages: fr, he, en`. It SHALL keep the telephone `+972-54-206-4625` and the street `11 Wyndham Deedes St`. It SHALL include an English name and description for each of the four services, the five English HTML URLs, their mirrors, and the English short answers. For services it SHALL include `#implantology`, `#whitening`, `#cleaning`, and `#aesthetic` with the English answer. It SHALL NOT add `dateModified` or copy the three testimonials as ratings.

#### Scenario: Languages and English home
- **WHEN** `/llms.txt` is requested
- **THEN** it contains `languages: fr, he, en` and `https://white-smile-tau.vercel.app/en/`
- **AND** it still contains `+972-54-206-4625` and `11 Wyndham Deedes St`

#### Scenario: English implant anchor
- **WHEN** `/llms.txt` is requested
- **THEN** it contains `https://white-smile-tau.vercel.app/en/services/#implantology` and the English answer for that anchor

### Requirement: English page structured data matches the page
On an English page, the clinic description, the offer-catalog name, and the four service names and descriptions in the page structured data SHALL be English. The practitioner job title SHALL be `Dentist`. The business id, telephone `+972-54-206-4625`, street `11 Wyndham Deedes St`, and published coordinates SHALL stay unchanged. The three testimonials SHALL NOT be emitted as `Review` or `AggregateRating`.

#### Scenario: English job title and phone
- **WHEN** the structured data of `/en/` is read
- **THEN** the employee job title is `Dentist`, the description is English, and the telephone is `+972-54-206-4625`

#### Scenario: No review markup
- **WHEN** the structured data of `/en/` is read
- **THEN** it does not contain `Review` or `AggregateRating`

### Requirement: Machine-readable clinic file names English
`/structured-data.json` SHALL list English, French, and Hebrew as available languages. It SHALL include English names and descriptions for the four services and SHALL keep the French and Hebrew ones.

#### Scenario: Available languages
- **WHEN** `/structured-data.json` is requested
- **THEN** the available languages include English, French, and Hebrew
- **AND** each of the four services has an English name and description

### Requirement: Generated routes stay the served copies
The bodies served at `/llms.txt` and `/structured-data.json` SHALL be the generated routes that include English. A static file of the same public name SHALL NOT replace those bodies.

#### Scenario: Served llms.txt includes English
- **WHEN** `/llms.txt` is requested
- **THEN** the served body is the generated citation file and includes `https://white-smile-tau.vercel.app/en/`
