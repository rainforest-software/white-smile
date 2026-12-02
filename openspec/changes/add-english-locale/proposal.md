# Proposal

## Why

Le cabinet reçoit déjà des habitants de Jérusalem, des visiteurs de passage et des patients qui cherchent un dentiste en anglais. Le site ne sert que `/fr/` et `/he/`. Un visiteur anglophone tombe sur le français, et les signaux de recherche comme les fichiers cités par les assistants n’annoncent pas l’anglais. Il faut une version anglaise aussi fluide que le français, sans inventer de faits, et faire pointer le SEO et le GEO vers ces mêmes pages.

## What Changes

- Ajouter la locale `en`, préfixe toujours présent, sens gauche à droite, sur les cinq pages déjà publiées : accueil, soins, tarifs, contact, à propos. Le français reste la locale par défaut et la cible de `x-default`. L’hébreu et le français déjà en ligne ne changent pas de texte ni d’URL.
- Écrire `messages/en.json` à partir des faits du catalogue français, dans un anglais clinique naturel. Ce n’est pas un calque. Les noms de lieux établis sont ceux de l’anglais : Jerusalem, German Colony, Israel. Le nom du Dr Chiche, White Smile, l’adresse `11 Wyndham Deedes St`, le téléphone, l’Instagram et les trois avis (noms et note) restent. La phrase qui accueille les patients francophones est réécrite pour les patients anglophones, au lieu d’être traduite mot à mot.
- Afficher `EN` dans le sélecteur, entre `FR` et `עב`. La police latine déjà utilisée pour le français sert aussi l’anglais.
- Aligner les signaux de recherche : canonique `/en/…/`, `hreflang` `en` à côté de `fr`, `he` et `x-default`, sitemap sans `lastmod` et sans miroirs, locale Open Graph `en_US`. L’image de partage reste « White Smile / Jerusalem ». Le middleware reconnaît `/en`.
- Aligner les fichiers citables : miroirs `/en/…md/`, `llms.txt` (`languages: fr, he, en` et descriptions anglaises des quatre soins), JSON-LD de la page anglaise, et `availableLanguage` qui inclut l’anglais. Aucun horaire, diplôme, code postal, montant ou avis schema.org n’est ajouté.
- La négociation déjà faite par next-intl enverra un visiteur dont le navigateur demande l’anglais de `/` vers `/en/`. Les URL `/fr/` et `/he/` explicites restent.

Hypothèses : l’hôte reste `https://white-smile-tau.vercel.app` ; aucun prix chiffré n’existe dans le français, donc l’anglais dit aussi « quote on request » ; le titre professionnel anglais du Dr Chiche est « Dentist ».

## Capabilities

### New Capabilities

- `english-pages`: pages publiques anglaises, sélecteur de langue, et contrat de traduction (fluidité, faits inchangés, français et hébreu préservés).
- `english-search-metadata`: canoniques, hreflang, sitemap, Open Graph et accès middleware de la locale `en`.
- `english-citations`: miroirs, `llms.txt`, JSON-LD et fiche machine-readable qui citent l’anglais avec les mêmes réponses que les pages.

### Modified Capabilities

- Aucune. `openspec list --specs` ne renvoie aucune spec publiée. Les exigences déjà livrées par `production-seo` et `generative-engine-geo` restent dans ces changements non archivés : ce plan ne réécrit pas le français, l’hébreu, le slash final, ni l’interdiction d’inventer une preuve.

## Impact

- `lib/business.ts` (`LOCALES`, textes et soins anglais, adresses), `i18n/request.ts`, `middleware.ts`, `components/LanguageSwitcher.tsx`, `messages/en.json`.
- `lib/seo.ts`, `app/sitemap.ts`, `components/JsonLd.tsx`, `app/structured-data.json/route.ts`, `lib/citations.ts`.
- Les routes de miroir sous `app/[locale]/` suivent déjà la locale : elles serviront `/en/` dès que `en` est une locale reconnue.
- `messages/fr.json` et `messages/he.json` ne sont pas réécrits. Pas de nouvelle page HTML, pas de blog, pas de CMS, pas de prise de rendez-vous en ligne, pas de nouveau domaine.
- Les routes `app/llms.txt/route.ts` et `app/structured-data.json/route.ts` restent la source servie. Un fichier statique du même nom dans `public/` ne doit pas les masquer.
