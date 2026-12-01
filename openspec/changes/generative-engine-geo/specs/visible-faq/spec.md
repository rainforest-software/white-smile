# Spec Delta

## Purpose

Keeps each visible question and its answer identical in the page and in that page's FAQPage, with the five homepage questions left as the source for those five answers.

## ADDED Requirements

### Requirement: Homepage FAQ stays the five published questions
The homepage in each locale SHALL show exactly these five questions and answers, and no sixth FAQ item. The FAQPage on that page SHALL use those strings and no others.

#### Scenario: French homepage questions are unchanged
- **WHEN** `/fr/` is rendered
- **THEN** the visible FAQ and the FAQPage both contain exactly these pairs: `Où se trouve le cabinet à Jérusalem ?` / `White Smile Dental Clinic, 11 Wyndham Deedes St, colonie allemande (Mochava Guermanit), Jérusalem.`; `Le cabinet pose-t-il des implants ?` / `Oui. Le cabinet est spécialisé en implantologie.`; `Comment prendre rendez-vous ?` / `Par téléphone ou par WhatsApp, au 054-2064625.`; `Qui est le praticien ?` / `Le Dr Chiche et son assistante dentaire, au cabinet de la colonie allemande.`; `Le blanchiment se fait-il au cabinet ?` / `Oui. Le blanchiment est réalisé au cabinet par le Dr Chiche.`

#### Scenario: Hebrew homepage questions are unchanged
- **WHEN** `/he/` is rendered
- **THEN** the visible FAQ and the FAQPage both contain exactly these pairs: `איפה המרפאה בירושלים?` / `White Smile Dental Clinic, וינדהם דידס 11, המושבה הגרמנית, ירושלים.`; `האם המרפאה מתקינה שתלים?` / `כן. המרפאה מתמחה בהשתלות שיניים.`; `איך קובעים תור?` / `בטלפון או ב-WhatsApp, במספר 054-2064625.`; `מי הרופא?` / `ד"ר Chiche והסייעת, במרפאה במושבה הגרמנית.`; `האם ההלבנה מתבצעת במרפאה?` / `כן. ההלבנה מתבצעת במרפאה, על ידי ד"ר Chiche.`

### Requirement: FAQPage copies the visible questions
Each public page that shows a question group SHALL include one FAQPage whose question names and accepted answers equal the visible question and answer strings on that page, in the same order. The page SHALL NOT include a second FAQPage with different wording.

#### Scenario: French services schema matches the page
- **WHEN** `/fr/services/` is rendered
- **THEN** every FAQPage question name equals a visible question on that page, every accepted answer equals the visible answer under that question, and the implantology answer is not the whitening answer

#### Scenario: Hebrew services schema matches the page
- **WHEN** `/he/services/` is rendered
- **THEN** the FAQPage question names and accepted answers equal the visible Hebrew questions and answers on that page

#### Scenario: Pricing schema matches the page and states no amount
- **WHEN** `/fr/pricing/` or `/he/pricing/` is rendered
- **THEN** the FAQPage answers equal the visible answers, state that the whitening formulas are on quote, and contain no numeric treatment price

#### Scenario: About and contact schemas match the page
- **WHEN** `/fr/about-business/`, `/he/about-business/`, `/fr/contact/`, or `/he/contact/` is rendered
- **THEN** that page's FAQPage answers equal its visible answers

### Requirement: Interior questions are not a second homepage FAQ
Services, pricing, about, and contact SHALL show their own questions. A services answer about implantology SHALL be the paragraph in `#implantology`. A services answer about whitening SHALL be the paragraph in `#whitening`. Those two answers SHALL differ. About SHALL answer who receives patients and whom the clinic receives. Contact SHALL answer how to call or write and what the address is. Where the fact is already one of the five homepage answers, the interior page SHALL use that same string.

#### Scenario: French services uses the section paragraphs
- **WHEN** `/fr/services/` is rendered
- **THEN** the visible implantology answer equals the text in `#implantology`, the visible whitening answer equals the text in `#whitening`, and those strings differ

#### Scenario: French about does not invent a new audience
- **WHEN** `/fr/about-business/` is rendered
- **THEN** one visible answer names Dr Chiche and his dental assistant, and another says the clinic receives Jerusalem residents, visitors, and French-speaking patients

#### Scenario: French contact reuses the published address and phone
- **WHEN** `/fr/contact/` is rendered
- **THEN** the visible address answer is `White Smile Dental Clinic, 11 Wyndham Deedes St, colonie allemande (Mochava Guermanit), Jérusalem.` and the visible answer for calling or writing contains `Par téléphone ou par WhatsApp, au 054-2064625.`

#### Scenario: Hebrew contact reuses the published address and phone
- **WHEN** `/he/contact/` is rendered
- **THEN** the visible address answer is `White Smile Dental Clinic, וינדהם דידס 11, המושבה הגרמנית, ירושלים.` and the visible answer for calling or writing contains `בטלפון או ב-WhatsApp, במספר 054-2064625.`

### Requirement: Pages without those questions have no FAQPage
A public response that does not show the question group SHALL NOT include an FAQPage. The clinic entity JSON-LD SHALL NOT be an FAQPage.

#### Scenario: Clinic entity is not an FAQ
- **WHEN** `/fr/` or `/he/` JSON-LD for the dental clinic is read
- **THEN** that entity's `@type` includes `DentalClinic` and does not include `FAQPage`

#### Scenario: Testimonials are not FAQ answers
- **WHEN** `/fr/` is rendered
- **THEN** the FAQPage does not contain the comment text of Sarah M., David L., or Rachel K.
