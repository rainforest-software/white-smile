# Spec Delta

## Purpose

Met les pages services, tarifs, à propos et contact dans le même langage visuel que l’accueil, sans changer leur rôle, leurs prix ni leur prise de contact.

## ADDED Requirements

### Requirement: Interior pages share the visual language
The services, pricing, about, and contact pages SHALL each open with a page title set in the same type and color system as the homepage, in French and in Hebrew.

#### Scenario: Services title
- **WHEN** a visitor opens `/fr/services` or `/he/services`
- **THEN** the page title is visible in the shared display type, on the clinic palette, and not as unstyled body text

#### Scenario: All four pages
- **WHEN** a visitor opens pricing, about, or contact in either locale
- **THEN** each page uses the same palette, display type, and spacing system as services

### Requirement: Services keep the current care story
The services page SHALL keep the whitening process, duration, safety, and expected-results content, and SHALL NOT add treatments beyond whitening, cleaning, and aesthetic dentistry.

#### Scenario: Process remains
- **WHEN** a visitor reads the French or Hebrew services page
- **THEN** the five existing whitening steps are still present in order

#### Scenario: No imported menu
- **WHEN** a visitor scans the services page
- **THEN** implants, aligners, emergency care, and other reference-site treatments are absent

### Requirement: Prices stay on quote
The pricing page SHALL show the three existing packages and SHALL show each price as a quote rather than a number.

#### Scenario: French packages
- **WHEN** a visitor opens `/fr/pricing`
- **THEN** Basic, Premium, and Ultra Whitening are shown and each price reads “Sur devis”

#### Scenario: Quote request
- **WHEN** a visitor chooses a package
- **THEN** the action opens WhatsApp and does not start an online checkout

### Requirement: Contact form still opens WhatsApp
The contact page SHALL keep a form for name, phone, and message. Submitting it SHALL open WhatsApp with those three fields and SHALL NOT send the data to a new server endpoint.

#### Scenario: Successful submit
- **WHEN** a visitor submits a name, a phone number, and a message
- **THEN** WhatsApp opens in a new context with that name, phone, and message in the text

#### Scenario: Contact facts
- **WHEN** a visitor views the contact page
- **THEN** the page also shows the localized address, the phone 054-2064625, and the Instagram profile

### Requirement: About keeps its five sections
The about page SHALL keep the who, where, what, why, and authority sections, followed by the location block.

#### Scenario: About structure
- **WHEN** a visitor opens `/fr/about-business` or `/he/about-business`
- **THEN** those five sections are present and the page names Dr Chiche and Mochava Guermanit

### Requirement: Interior photographs are public and credited
Any photograph on these pages SHALL follow the same public-license and credits rule as the homepage. These pages SHALL NOT use Smile LA images or label stock photos as White Smile patients.

#### Scenario: Credited asset
- **WHEN** an interior page shows a photograph
- **THEN** the file is a site asset listed in the credits file with its public source and author
