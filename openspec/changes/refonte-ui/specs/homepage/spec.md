# Spec Delta

## Purpose

Présente le cabinet dès l’accueil par un récit photographique, les trois soins réels, le praticien et le lieu, sans preuve sociale inventée.

## ADDED Requirements

### Requirement: Photographic hero with two actions
The homepage SHALL open with a full-bleed public photograph, a short location eyebrow, a large headline, one supporting sentence, a primary WhatsApp booking action, and a secondary action to the about or services page.

#### Scenario: French hero
- **WHEN** a visitor opens `/fr`
- **THEN** the first screen shows a photograph, the Jerusalem whitening headline, a WhatsApp booking link, and a second link that stays on the site

#### Scenario: Hebrew hero
- **WHEN** a visitor opens `/he`
- **THEN** the same structure is shown in Hebrew and aligned for right-to-left reading

### Requirement: Photographs are public and credited
Every photograph on the homepage SHALL be a publicly licensed image cleared for commercial use. The site SHALL ship a credits file naming the source and author of each file. The homepage SHALL NOT display images taken from Smile LA, from the clinic Instagram, or from a private patient record.

#### Scenario: Image source
- **WHEN** a homepage photograph is inspected
- **THEN** its file lives in the site’s own public assets and is listed in the credits file with a public-license source and author

#### Scenario: Reference site assets
- **WHEN** the homepage is loaded
- **THEN** no request is made to smilela.com for images, and no Smile LA photograph is embedded

### Requirement: Unsourced statistics are absent
The homepage SHALL NOT show patient counts, year counts, star totals, or review totals that are not stored in the business record.

#### Scenario: Hero proof line
- **WHEN** a visitor reads the hero
- **THEN** the unsourced “500+”, “10+”, and unlabeled “Avis Google” figures are absent

#### Scenario: No copied rating bar
- **WHEN** a visitor scrolls the homepage
- **THEN** there is no Google rating aggregate modeled on the reference site

### Requirement: No fake patient cases
The homepage SHALL NOT present stock photos, placeholders, or decorative smiles as before-and-after cases of White Smile patients.

#### Scenario: Removed placeholder grid
- **WHEN** a visitor looks for results
- **THEN** the three placeholder before/after cards captioned as real patients are gone

#### Scenario: Instagram instead of fabricated cases
- **WHEN** the page invites the visitor to see results
- **THEN** the invitation links to the clinic Instagram `@_white___smile_` and does not label a stock photo as a patient

### Requirement: Only the three real services
The homepage SHALL present teeth whitening, dental cleaning, and aesthetic dentistry, and SHALL NOT add treatments, a blog, financing, or online scheduling.

#### Scenario: Service list
- **WHEN** a visitor reads the services block
- **THEN** the only treatments named are whitening, cleaning, and aesthetic dentistry in the active locale

### Requirement: Practitioner and place are named
The homepage SHALL name Dr Chiche and SHALL show the Mochava Guermanit address with a link to the existing Google Maps search.

#### Scenario: Location block
- **WHEN** a visitor reaches the location section
- **THEN** they see Dr Chiche, 11 Wyndham Deedes St or its Hebrew form, and a directions link to Google Maps

### Requirement: Testimonials stay the existing copy
If the homepage shows testimonials, it SHALL use only the three comments already written for that locale and SHALL label them as patient comments rather than a verified rating source.

#### Scenario: French comments
- **WHEN** testimonials are visible on `/fr`
- **THEN** the visible names and texts are exactly the three entries already in the French messages
