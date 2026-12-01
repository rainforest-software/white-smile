# Spec Delta

## Purpose

Publishes one dental-clinic entity for White Smile, with the same name, address, phone, and services in the page schema and the machine-readable files.

## ADDED Requirements

### Requirement: One dental clinic entity
Every indexable page SHALL include JSON-LD for one local dental business whose `@type` includes `DentalClinic`, whose name is White Smile Dental Clinic, and whose `@id` is the site origin plus `#business`.

#### Scenario: French home schema identity
- **WHEN** `/fr/` is rendered
- **THEN** the JSON-LD `@id` is `https://white-smile-tau.vercel.app/#business` and the name is White Smile Dental Clinic

### Requirement: NAP matches the public address and phone
The schema telephone SHALL be `+972-54-206-4625`. The schema street SHALL be `11 Wyndham Deedes St`, the locality Jerusalem, and the country `IL`. Visible contact text SHALL show that street, or its Hebrew form `וינדהם דידס 11`, and the display phone `054-2064625`.

#### Scenario: French contact NAP
- **WHEN** `/fr/contact/` is rendered
- **THEN** the visible address contains `11 Wyndham Deedes St`, the visible phone is `054-2064625`, and the JSON-LD telephone is `+972-54-206-4625`

### Requirement: Geo pin is the clinic street
The schema coordinates SHALL identify 11 Wyndham Deedes St in the German Colony. Latitude SHALL be between 31.760 and 31.767 inclusive. Longitude SHALL be between 35.218 and 35.224 inclusive. The coordinates SHALL NOT be 31.7683 and 35.2198.

#### Scenario: City-center pin is gone
- **WHEN** `/fr/` JSON-LD is read
- **THEN** latitude and longitude fall inside those bounds and are not 31.7683 and 35.2198

### Requirement: No invented proof
The JSON-LD SHALL NOT include `openingHours`, `postalCode`, `AggregateRating`, `Review`, or a medical license identifier. The three existing homepage comments SHALL remain visible and SHALL NOT be copied into structured data.

#### Scenario: Testimonials stay out of schema
- **WHEN** `/fr/` JSON-LD is read
- **THEN** it contains neither `AggregateRating` nor `Review`, and the page still shows the three existing French comments

### Requirement: Each service has its own description
The offer catalog SHALL list implantology, teeth whitening, dental cleaning, and dental aesthetics in the page locale. Each service description SHALL name that service. The whitening, cleaning, and aesthetics descriptions SHALL NOT repeat the implantology description.

#### Scenario: Whitening is not described as implantology
- **WHEN** `/fr/` JSON-LD is read
- **THEN** the whitening offer description differs from the implantology offer description and mentions whitening

### Requirement: Schema image is not a stock portrait
The business `logo` or `image` SHALL be a site asset that is not `hero.jpg`, `whitening.jpg`, `cleaning.jpg`, or `aesthetic.jpg`.

#### Scenario: Hero portrait is not the business image
- **WHEN** `/fr/` JSON-LD is read
- **THEN** its logo and image URLs do not end with those four filenames

### Requirement: Machine-readable files match the entity
`/llms.txt` and `/structured-data.json` SHALL use the same host, phone, street, and four service names as the page schema. They SHALL list French and Hebrew as the site languages and SHALL NOT list English as a site language.

#### Scenario: llms.txt host and phone
- **WHEN** `/llms.txt` is fetched
- **THEN** it contains `https://white-smile-tau.vercel.app` and `+972-54-206-4625` and does not claim English as a site language
