# Spec Delta

## Purpose

Gives each existing French and Hebrew page one clear topic, a heading a searcher can match, and a visible FAQ that the structured data repeats exactly.

## ADDED Requirements

### Requirement: One h1 per indexable page
Each indexable page SHALL render exactly one `h1`.

#### Scenario: French services has a single h1
- **WHEN** `/fr/services/` is rendered
- **THEN** the document contains one `h1`

### Requirement: Interior headings name the page topic
The services `h1` SHALL NOT be only `Soins` or `טיפולים`. The pricing `h1` or the line directly under it SHALL mention whitening in that locale. The about `h1` or the line directly under it SHALL mention the clinic or Dr Chiche in that locale. The contact `h1` or the line directly under it SHALL mention Jerusalem in that locale.

#### Scenario: French services heading
- **WHEN** `/fr/services/` is rendered
- **THEN** the `h1` is not `Soins` and it names a dental care or the clinic in Jerusalem

#### Scenario: Hebrew contact place
- **WHEN** `/he/contact/` is rendered
- **THEN** the `h1` or the subtitle directly under it contains `ירושלים`

### Requirement: Services page describes all four cares
The services page in each locale SHALL show a heading and a distinct description for implantology, whitening, cleaning, and aesthetic dentistry. The whitening steps SHALL be labeled as whitening, not as the implant process.

#### Scenario: French services lists four cares
- **WHEN** `/fr/services/` is rendered
- **THEN** the page has separate headings for implantology, whitening, cleaning, and aesthetic dentistry, and the whitening steps are under the whitening heading

### Requirement: Prices stay on quote
The pricing page SHALL describe the professional laser whitening and the maintenance kit as priced on quote. It SHALL NOT show a numeric treatment price.

#### Scenario: French pricing has no invented amount
- **WHEN** `/fr/pricing/` is rendered
- **THEN** both offers are marked on quote and no shekel amount is shown for a treatment

### Requirement: Homepage FAQ is visible and marked up
The homepage in each locale SHALL show at least these questions: where the clinic is, whether it places implants, how to book, who the dentist is, and whether whitening is done at the clinic. Each answer SHALL be visible text. The page JSON-LD SHALL include an `FAQPage` whose questions and answers are those visible strings and no others.

#### Scenario: French FAQ matches the schema
- **WHEN** `/fr/` is rendered
- **THEN** those five questions are visible and the `FAQPage` questions and answers equal the visible question and answer text

#### Scenario: Hebrew FAQ is Hebrew
- **WHEN** `/he/` is rendered
- **THEN** the same five topics are visible in Hebrew and the `FAQPage` uses that Hebrew text
