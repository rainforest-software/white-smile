# Design

## Context

Le site est une app Next.js dont la locale vient de `LOCALES` dans `lib/business.ts` (`fr`, `he`, défaut `fr`). `i18n/routing.ts` branche next-intl dessus, préfixe toujours présent. Les pages, le sitemap, les métadonnées et `formatLlmsTxt` parcourent déjà `routing.locales`. En revanche plusieurs branchements sont binaires : `locale === "he" ? … : français` dans `lib/seo.ts` (Open Graph), `components/JsonLd.tsx`, `getFullAddress` et `getFullAddressWithNeighborhood`. Le matcher de `middleware.ts` et le garde de `i18n/request.ts` nomment seulement `fr|he`. Le sélecteur code `["fr", "he"]`.

Les textes visibles vivent dans `messages/fr.json` et `messages/he.json`. Les soins cités dans `llms.txt` et le JSON-LD lisent encore `BUSINESS.services` (`nameFr`, `descriptionFr`, `nameHe`, `descriptionHe`), qui répètent les phrases des messages. `public/` ne contient ni `llms.txt` ni `structured-data.json` : les routes `app/llms.txt/route.ts` et `app/structured-data.json/route.ts` sont bien celles qui sont servies. Voir `proposal.md` pour le motif.

## Goals / Non-Goals

**Goals:**

- Faire de `en` une locale de premier rang, pour que le sitemap, les hreflang, les pages statiques et les miroirs suivent sans liste parallèle.
- Une seule rédaction anglaise, réutilisée par la page, le miroir, `llms.txt` et le JSON-LD.
- Garder le français comme défaut et comme `x-default`.

**Non-Goals:**

- Réécrire le français ou l’hébreu, changer l’image de partage, ajouter une page, un prix, un horaire ou un diplôme.
- Introduire un CMS ou un service de traduction.

## Decisions

### 1. Étendre `LOCALES` à `["fr", "en", "he"]`

`DEFAULT_LOCALE` reste `"fr"`. L’ordre met l’anglais entre le français et l’hébreu, ce qui aligne le sélecteur (`FR`, `EN`, `עב`) et l’ordre des hreflang. Le sélecteur itère cette liste au lieu d’un tableau figé. `i18n/request.ts` accepte toute valeur de `routing.locales` au lieu du couple `"fr" | "he"`.

Alternative écartée : une liste d’affichage différente de `LOCALES`. Deux ordres divergeraient dès le prochain locale.

### 2. Le catalogue anglais est `messages/en.json`, calé sur les clés françaises

Même arbre que `fr.json`. La rédaction suit le sens et le registre du français (phrases courtes, aucun superlatif nouveau), pas l’ordre des mots. Glossaire obligatoire, pour éviter le calque :

| Français publié | Anglais |
| --- | --- |
| cabinet | clinic |
| colonie allemande | German Colony |
| Mochava Guermanit | inchangé, entre parenthèses là où le français le donne |
| Jérusalem / Israël | Jerusalem / Israel |
| implantologie | dental implants |
| blanchiment dentaire | teeth whitening |
| blanchiment laser professionnel | professional laser teeth whitening |
| nettoyage dentaire | dental cleaning |
| esthétique dentaire | cosmetic dentistry |
| sur devis | quote on request |
| gouttières | whitening trays |
| assistante dentaire | dental assistant |
| chirurgien-dentiste | Dentist |
| patients francophones | English-speaking patients |

Les noms Dr Chiche, White Smile, `11 Wyndham Deedes St`, `054-2064625`, `+972-54-206-4625` et `@_white___smile_` ne se traduisent pas. Les trois avis gardent Sarah M., David L., Rachel K. et la note 5.

Alternative écartée : traduire « implantologie » par « implantology » et « esthétique » par « dental aesthetics ». C’est compréhensible, mais ce n’est pas l’anglais qu’un patient cherche ou lit.

### 3. Les champs anglais de `BUSINESS` reprennent les phrases du catalogue

Ajouter `descriptionEn`, `nameEn`, et pour chaque soin `nameEn` / `descriptionEn`, plus `appointmentNote.en`. `descriptionEn` d’un soin est la même phrase que le texte visible correspondant dans `messages/en.json` (implantologie, durée du blanchiment, nettoyage, esthétique). `JsonLd` et `formatLlmsTxt` choisissent le bloc par locale (`fr`, `en`, `he`) au lieu du test « hébreu, sinon français ». `getFullAddress("en")` rend `11 Wyndham Deedes St, Jerusalem, Israel`. `getFullAddressWithNeighborhood("en")` rend `11 Wyndham Deedes St, German Colony, Jerusalem`.

`availableLanguage` devient `["French", "Hebrew", "English"]`. Les noms et descriptions français et hébreux restent dans le JSON. Le `jobTitle` anglais est `Dentist`. Les `alternateName` existants restent ; on peut y ajouter le nom anglais du cabinet, sans retirer « Blanchiment dentaire Jérusalem ».

Alternative écartée : faire lire le JSON-LD directement dans `messages/*.json` et supprimer les champs de `BUSINESS`. Plus cohérent à long terme, mais cela déplace aussi le français et l’hébreu hors du périmètre.

### 4. Open Graph `en_US`, hreflang `en`

`generatePageMetadata` mappe `fr` → `fr_FR`, `en` → `en_US`, `he` → `he_IL`. Le hreflang reste le code court `en`, comme `fr` et `he` aujourd’hui. `x-default` continue d’utiliser `routing.defaultLocale`. L’image `opengraph-image.tsx` dit déjà « White Smile / Jerusalem » : on ne la décline pas par langue.

Alternative écartée : `en_IL`. Peu d’aperçus sociaux le reconnaissent, alors que `he_IL` et `fr_FR` sont les locales déjà publiées pour les deux autres langues.

### 5. Le matcher middleware inclut `en`

`config.matcher` devient `["/", "/(fr|he|en)", "/(fr|he|en)/:path*"]`. Sans cela, `/en` n’entre pas dans le middleware : pas de redirection de slash, et `requestLocale` retombe sur le français, donc une URL anglaise afficherait le catalogue français. On ne désactive pas la détection de locale : un `Accept-Language: en` sur `/` va vers `/en/`, conformément à la spec. Un cookie de locale déjà posé continue de primer, comme aujourd’hui.

La police de l’anglais est Inter, déjà choisie pour tout locale autre que `he`. `dir` reste `ltr` hors hébreu.

### 6. Les fichiers GEO suivent la locale, sans copie statique

`lib/citations.ts` importe `en` à côté de `fr` et `he`. `languages:` est dérivé de `routing.locales` (`fr, en, he`) plutôt qu’écrit `fr, he`. Les lignes de soins ajoutent `en:` à côté de `fr:` et `he:`. Les routes de miroir sous `app/[locale]/` n’ont pas besoin d’un nouveau fichier : `mirrorResponse` refuse déjà une locale absente de `routing.locales`. Aucun fichier ne revient dans `public/` sous le nom `llms.txt` ou `structured-data.json`.

## Risks / Trade-offs

- [Une phrase anglaise de `BUSINESS` diverge du catalogue] → La tâche de traduction écrit d’abord `messages/en.json`, puis copie les quatre descriptions de soins et la description du cabinet dans `BUSINESS` sans les reformuler.
- [Un calque passe la relecture] → La tâche de relecture cherche les restes français (`Accueil`, `colonie`, `devis`, `séance`, `gouttière`) et les termes du glossaire à ne pas utiliser (`implantology` comme titre, `dental aesthetics`, `French-speaking`).
- [Un visiteur anglophone qui avait le cookie français reste sur `/fr/`] → Comportement déjà celui de next-intl. Le sélecteur reste le moyen explicite de changer. On ne vide pas les cookies.
- [Le JSON-LD anglais et le français partagent le même `@id`] → Voulu. C’est une seule fiche cabinet, pas trois entreprises.

## Migration Plan

Déploiement par le build habituel. Aucune redirection depuis `/fr/` ou `/he/`. Retour arrière : retirer `en` de `LOCALES` et le matcher, ce qui cesse de générer les URL anglaises sans toucher aux URL déjà indexées en français et en hébreu.

## Open Questions

Aucune. Les choix qui changeraient les specs (défaut français, `en_US`, German Colony, titre Dentist, pas de prix) sont déjà tranchés dans la proposition.
