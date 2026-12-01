# Spec Delta

## Purpose

Donne à chaque page publique un cadre commun : navigation, langue, actions de rendez-vous, et le nom, l’adresse et le téléphone du cabinet.

## ADDED Requirements

### Requirement: Existing routes stay reachable
The chrome SHALL link to home, services, pricing, about, and contact on their current URLs in both locales.

#### Scenario: French navigation
- **WHEN** a visitor opens any page under `/fr`
- **THEN** the navigation offers the five existing destinations and each link stays on the matching `/fr` route

#### Scenario: Hebrew navigation
- **WHEN** a visitor opens any page under `/he`
- **THEN** the same five destinations are offered in Hebrew and each link stays on the matching `/he` route

### Requirement: Language switch keeps the current page
The chrome SHALL switch between French and Hebrew without leaving the current page, and SHALL set the document direction to match the locale.

#### Scenario: Switch from services
- **WHEN** a visitor on `/fr/services` chooses Hebrew
- **THEN** the browser navigates to `/he/services`

#### Scenario: Hebrew direction
- **WHEN** the active locale is Hebrew
- **THEN** the document direction is right-to-left and the chrome layout mirrors

#### Scenario: French direction
- **WHEN** the active locale is French
- **THEN** the document direction is left-to-right

### Requirement: Call and WhatsApp on every page
The chrome SHALL offer a telephone call and a WhatsApp conversation on every public page, using the clinic phone and the existing default WhatsApp message.

#### Scenario: Wide screen
- **WHEN** a visitor views a public page on a wide screen
- **THEN** the header exposes both a call action and a WhatsApp action

#### Scenario: Narrow screen
- **WHEN** a visitor views a public page on a narrow screen
- **THEN** a persistent bar exposes both a call action and a WhatsApp action

#### Scenario: Mobile navigation
- **WHEN** a visitor on a narrow screen opens the menu
- **THEN** the five destinations, the language switch, the call action, and the WhatsApp action are available

### Requirement: Footer states the NAP
The footer SHALL show the clinic name, the localized street address, and the display phone from the business record.

#### Scenario: French address
- **WHEN** a visitor views a French page
- **THEN** the footer shows White Smile Dental Clinic, 11 Wyndham Deedes St, Jérusalem, and 054-2064625

#### Scenario: Hebrew address
- **WHEN** a visitor views a Hebrew page
- **THEN** the footer shows the Hebrew street form of the same address and the same phone number

### Requirement: Chrome keeps the White Smile identity
The chrome SHALL use the clinic navy, cream, and gold palette. It SHALL NOT use the reference site’s logo, name, wording, or coral-red controls.

#### Scenario: Header identity
- **WHEN** a visitor sees the header
- **THEN** it identifies White Smile, uses the dark clinic palette with a gold accent, and contains no Smile LA branding

### Requirement: Structured data stays on public pages
The chrome SHALL keep the existing dental-clinic structured data on every public page.

#### Scenario: Home page markup
- **WHEN** a visitor opens the French or Hebrew home page
- **THEN** the page still includes the local-business JSON-LD for White Smile Dental Clinic
