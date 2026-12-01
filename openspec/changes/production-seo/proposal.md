# Proposal

## Why

Le site est déjà indexable (titres, hreflang, JSON-LD, sitemap, `llms.txt`), mais la version en ligne n’est pas cohérente pour un cabinet dentaire local. Le sitemap publie des URL sans slash final (`/fr`, `/fr/services`) alors que les canoniques et les redirections 308 servent `/fr/` et `/fr/services/`. Les coordonnées du schéma (31.7683, 35.2198) sont le centroïde de Jérusalem, pas le 11 Wyndham Deedes. L’image Open Graph est un portrait 2000×3120 déclaré 1200×630, et les quatre offres du schéma répètent la même description d’implantologie. Tant que ces signaux divergent, Google et les moteurs de réponse ne peuvent pas s’appuyer sur une seule fiche du cabinet.

## What Changes

- Aligner canonique, hreflang, sitemap et robots sur les URL réellement servies, avec slash final, et sur un seul hôte (`BUSINESS.url`).
- Raccourcir les titres pour l’affichage SERP, garder une description unique par page et par locale, et retirer la balise `keywords` identique sur toutes les pages.
- Publier une image de partage 1200×630 qui ne présente pas un portrait de banque d’images comme le visage du cabinet.
- Corriger l’entité locale : NAP unique, géolocalisation du cabinet, descriptions de soins distinctes, sans horaires, code postal, diplôme ou note inventés.
- Rendre la FAQ déjà écrite dans `llms.txt` visible sur le site, et n’émettre un `FAQPage` que pour ce texte visible.
- Ne pas baliser les trois commentaires existants en `Review` ou `AggregateRating`.
- Faire de `llms.txt` et du JSON machine-readable le reflet de `lib/business.ts`, y compris l’hôte canonique.
- Passer le chargement des polices de `display: block` à `display: swap` pour limiter le texte invisible au premier rendu.
- Laisser les robots d’indexation et les crawlers IA accéder aux pages publiques. Le cabinet a intérêt à être cité.

Hypothèses, faute d’un domaine ou d’horaires fournis : l’hôte canonique reste `https://white-smile-tau.vercel.app` jusqu’à un domaine donné par le cabinet ; aucun code postal, aucun horaire et aucun numéro d’ordre ne sont inventés ; les trois avis déjà rédigés restent affichés tels quels, sans devenir une note Google.

## Capabilities

### New Capabilities

- `search-metadata`: titres, descriptions, canoniques, hreflang, sitemap, robots et image de partage pour les pages françaises et hébraïques.
- `local-business-entity`: fiche schema.org, NAP, géolocalisation et fichiers machine-readable du cabinet, sans preuve inventée.
- `searchable-pages`: intention de recherche de chaque page existante, titres visibles et FAQ affichée.

### Modified Capabilities

- Aucune. `openspec list --specs` ne renvoie aucune spec publiée. Les exigences de `refonte-ui` restent dans ce changement non archivé : ce plan ne réécrit pas les trois avis et ne présente pas les photos Pexels comme des patients.

## Impact

- `lib/seo.ts`, `lib/business.ts`, `app/sitemap.ts`, `app/robots.ts`, `components/JsonLd.tsx`, `app/[locale]/layout.tsx`, `messages/fr.json`, `messages/he.json`.
- `public/llms.txt` et `public/structured-data.json` : une seule source avec `BUSINESS`, pour qu’ils ne divergent plus du schéma de page.
- Nouvelle image de partage sous `public/`. Les photos de soins existantes et `public/photos/CREDITS.md` restent.
- Pages touchées pour le H1 et la FAQ : accueil, services, tarifs, contact, à propos. Aucune route nouvelle, aucun CMS, aucun blog, aucune prise de rendez-vous en ligne.
- Hors code : soumettre le sitemap dans Search Console et rapprocher la fiche Google Business Profile restent des actions du cabinet. L’accès Vercel de l’équipe n’a pas pu être lu (403) ; l’audit s’appuie sur le HTML public de `https://white-smile-tau.vercel.app`.
