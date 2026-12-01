# Spec Delta

## Purpose

Puts a short, citable answer at the start of each public page, phrases question-bearing headings as questions, and keeps implantology and whitening as two different answers.

## ADDED Requirements

### Requirement: Each public page opens with a short answer
For `/fr/` and `/he/`, and for services, pricing, contact, and about-business in both locales, the first paragraph after the page `h1` SHALL answer that page in one or two sentences: who, where, which care, or how to book, using only facts already published for that page. The homepage visual `h1` SHALL stay in place.

#### Scenario: French home answer follows the visual title
- **WHEN** `/fr/` is rendered
- **THEN** the `h1` is unchanged and the first paragraph after it names Dr Chiche, Jerusalem, and `054-2064625`

#### Scenario: Hebrew home answer follows the visual title
- **WHEN** `/he/` is rendered
- **THEN** the first paragraph after the `h1` names ד"ר Chiche or ד״ר Chiche, contains `ירושלים`, and contains `054-2064625`

#### Scenario: French services answer names the clinic cares
- **WHEN** `/fr/services/` is rendered
- **THEN** the first paragraph after the `h1` states that implantology, whitening, cleaning, and aesthetic dentistry are offered at the Jerusalem clinic

#### Scenario: Hebrew services answer names the clinic cares
- **WHEN** `/he/services/` is rendered
- **THEN** the first paragraph after the `h1` states that השתלות שיניים, הלבנה, ניקוי, and אסתטיקה are offered at the Jerusalem clinic

#### Scenario: Pricing answer is on quote
- **WHEN** `/fr/pricing/` or `/he/pricing/` is rendered
- **THEN** the first paragraph after the `h1` says both whitening formulas are on quote and shows no numeric treatment price

#### Scenario: About answer says who receives whom
- **WHEN** `/fr/about-business/` is rendered
- **THEN** the first paragraph after the `h1` names Dr Chiche and his dental assistant and says the clinic receives Jerusalem residents, visitors, and French-speaking patients

#### Scenario: Hebrew about answer says who receives whom
- **WHEN** `/he/about-business/` is rendered
- **THEN** the first paragraph after the `h1` names the dentist and assistant and says the clinic receives Jerusalem residents, visitors, and French speakers

#### Scenario: Contact answer says how to reach the clinic
- **WHEN** `/fr/contact/` is rendered
- **THEN** the first paragraph after the `h1` gives the phone `054-2064625` or `+972-54-206-4625` and the street `11 Wyndham Deedes St`

#### Scenario: Hebrew contact answer says how to reach the clinic
- **WHEN** `/he/contact/` is rendered
- **THEN** the first paragraph after the `h1` gives the phone `054-2064625` or `+972-54-206-4625` and the street `וינדהם דידס 11`

### Requirement: Question-bearing headings are questions
A section heading that answers where the clinic is, who receives patients, how to book, or whether a named care is offered SHALL be written as that question in the page locale. Detail SHALL follow the answer. Headings that only label testimonials or illustration captions SHALL stay as they are.

#### Scenario: French location heading is the address question
- **WHEN** `/fr/` is rendered
- **THEN** the location section heading is `Où se trouve le cabinet à Jérusalem ?`

#### Scenario: Hebrew location heading is the address question
- **WHEN** `/he/` is rendered
- **THEN** the location section heading is `איפה המרפאה בירושלים?`

#### Scenario: French care headings are questions
- **WHEN** `/fr/services/` is rendered
- **THEN** the implantology heading and the whitening heading each contain `?`

#### Scenario: Hebrew care headings are questions
- **WHEN** `/he/services/` is rendered
- **THEN** the implantology heading and the whitening heading each contain `?`

### Requirement: Implantology and whitening are different answers
The services page SHALL keep implantology and whitening in separate sections. Each section SHALL have its own stable fragment, the same fragment in both locales. The implantology paragraph SHALL NOT equal the whitening paragraph.

#### Scenario: French sections do not share a paragraph
- **WHEN** `/fr/services/` is rendered
- **THEN** the element `#implantology` and the element `#whitening` contain different paragraphs, the implantology paragraph contains `implantologie`, and the whitening paragraph contains `blanchiment` and does not describe implant placement

#### Scenario: Hebrew sections do not share a paragraph
- **WHEN** `/he/services/` is rendered
- **THEN** `#implantology` and `#whitening` contain different paragraphs, and the whitening paragraph contains `הלבנ` and is not the implantology paragraph

#### Scenario: Fragments are stable
- **WHEN** `/fr/services/#implantology` and `/he/services/#whitening` are opened
- **THEN** each fragment lands on that care's section, and the fragments are `implantology` and `whitening`

### Requirement: Stock photos are not the dentist or clinic patients
Rendered image alternative text and captions SHALL NOT describe a Pexels photograph as a patient of the clinic or as the face of Dr Chiche. The three existing testimonials SHALL remain visible and SHALL NOT be rewritten.

#### Scenario: French home photos stay anonymous
- **WHEN** `/fr/` is rendered
- **THEN** no image `alt` and no caption contains `Dr Chiche` or `patient`, and the three comments by Sarah M., David L., and Rachel K. are still the visible testimonial text
