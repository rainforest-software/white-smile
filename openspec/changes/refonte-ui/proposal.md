# Proposal

## Why

White Smile a déjà une identité (crème, marine, or) et le bon contenu local, mais le site ne la montre pas. L’accueil est typographique, sans photo, et les pages intérieures retombent sur un texte brut. Les emplacements avant/après sont des placeholders présentés comme des patients réels. Le cabinet a besoin d’une présence aussi soignée et percutante qu’un site dentaire de référence comme [Smile LA](https://smilela.com/), sans copier sa marque et sans utiliser d’images qui ne sont pas publiques.

## What Changes

- Recomposer toutes les pages publiques (`/`, `/services`, `/pricing`, `/about-business`, `/contact`, en français et en hébreu) dans un langage visuel unique : hero photographique plein écran, titres condensés très grands, sections photo, un seul accent or, angles nets.
- Remplacer l’en-tête, le pied de page et la barre d’action mobile par un cadre sombre, lisible, avec téléphone et WhatsApp toujours accessibles.
- Introduire des photographies publiques sous licence libre (Unsplash, Pexels ou équivalent), créditées dans le dépôt. Aucune image de Smile LA, d’Instagram ou de patient réel sans droit explicite.
- Retirer le bloc avant/après factice et les compteurs non sourcés du hero (`500+`, `10+`, « Avis Google » sans note). Ne pas inventer d’agrégat d’avis façon Smile LA.
- Aligner les pages intérieures sur le même système, au lieu du texte `slate` actuel.
- Conserver les routes, les locales, le RTL hébreu, le NAP, le JSON-LD, le sitemap, les métadonnées et l’envoi du formulaire vers WhatsApp.
- Ne pas ajouter les offres de Smile LA (implants, aligneurs, blog, financement, prise de rendez-vous en ligne). Les trois soins restent blanchiment, nettoyage et esthétique. La conversion reste l’appel et WhatsApp.

## Capabilities

### New Capabilities

- `site-chrome`: cadre persistant — navigation, changement de langue, actions téléphone et WhatsApp, pied de page NAP — en français et en hébreu (RTL).
- `homepage`: récit d’accueil photographique, services, praticien, avis déjà rédigés, lieu, et honnêteté des visuels.
- `practice-pages`: présentation des pages services, tarifs, à propos et contact dans le même langage visuel, sans changer leur rôle ni leurs données.

### Modified Capabilities

- Aucune. Le dépôt n’a pas encore de specs.

## Impact

- Composants UI : `Header`, `Footer`, `StickyCTA`, sections d’accueil, pages `app/[locale]/*`, `ContactForm`, `globals.css`, `tailwind.config.ts`, polices dans `app/[locale]/layout.tsx`.
- Nouveaux fichiers statiques sous `public/` (photos libres + fichier de crédits). Aucune nouvelle dépendance npm prévue ; `next/image` et `next/font` suffisent.
- Textes : ajustements de titres courts dans `messages/fr.json` et `messages/he.json` pour les grands titres. Le fond métier (adresse, téléphone, Dr Chiche, Mochava Guermanit) ne change pas.
- Hors périmètre : SEO technique déjà en place (`lib/seo.ts`, `JsonLd`, `sitemap`, `robots`, `llms.txt`), logique métier de `lib/business.ts`, nouveau service, CMS, réservation en ligne.
