# Design

## Context

Voir `proposal.md` pour le motif. Le site est Next.js 14, `trailingSlash: true`, locales `fr` et `he` avec préfixe obligatoire. `BUSINESS.url` est `https://white-smile-tau.vercel.app`. Les canoniques rendus ont déjà le slash final ; le sitemap, non. Le JSON-LD est le même bloc sur toutes les pages, monté dans le layout. Les photos sont des fichiers Pexels listés dans `public/photos/CREDITS.md`. Les trois avis de l’accueil viennent du changement `refonte-ui` et ne doivent pas être réécrits.

## Goals / Non-Goals

**Goals:**

- Une fonction d’URL partagée par les métadonnées, le sitemap et les fichiers machine-readable.
- Un schéma cabinet stable, plus une `FAQPage` seulement là où les questions sont visibles.
- Des titres qui tiennent dans 60 caractères, sans balise `keywords`.
- Une image de partage générée, sans portrait.

**Non-Goals:**

- Acheter ou brancher un domaine. L’hôte reste `BUSINESS.url`.
- Ajouter des routes, un blog, une prise de rendez-vous, ou des pages légales.
- Inventer un code postal, des horaires, un numéro d’ordre, des prix ou une note.
- Changer les trois commentaires, les crédits photo, ou la palette.

## Decisions

### 1. Une fonction d’URL, slash inclus

Ajouter un helper qui construit `BUSINESS.url + / + locale + path + /`. L’accueil est `/{locale}/`. `generatePageMetadata` et `sitemap.ts` l’utilisent tous les deux. Ne pas s’en remettre au fait que Next recolle parfois le slash : le sitemap ne le fait pas aujourd’hui.

Alternative écartée : retirer `trailingSlash`. Les URL déjà servies et les canoniques en ligne ont le slash ; les changer créerait un deuxième jeu d’URL.

Piège : si le helper met le slash et que Next en ajoute un second, le canonique devient `/fr//`. Vérifier le HTML rendu et ne garder qu’un seul slash.

`lastmod` est retiré du sitemap. La valeur actuelle est `new Date()` à chaque génération, donc fausse. Pas de date de contenu fiable à la place.

### 2. Titres dans les messages, descriptions conservées si elles passent

Réécrire seulement `metadata.*.title` dans `messages/fr.json` et `messages/he.json`. Retirer le tableau `keywords` de `generatePageMetadata`. Garder une description existante lorsqu’elle est unique et d’au plus 160 caractères ; la raccourcir sinon.

Titres français retenus :

| Page | Titre |
| --- | --- |
| Accueil | Cabinet dentaire à Jérusalem \| Dr Chiche |
| Services | Implantologie et blanchiment \| Jérusalem |
| Tarifs | Tarifs du blanchiment \| Jérusalem |
| Contact | Contact du cabinet \| Jérusalem |
| À propos | Le cabinet du Dr Chiche \| Jérusalem |

Les titres hébreux suivent le même découpage : lieu ou soin d’abord, `ד״ר Chiche` ou `ירושלים` à la fin, mesurés en caractères JavaScript (`String.length`) et plafonnés à 60. Ne pas copier les titres français tels quels.

### 3. Image de partage via la convention Next

Ajouter `app/[locale]/opengraph-image.tsx` et `app/[locale]/twitter-image.tsx` avec `ImageResponse`, taille 1200×630. Le visuel est typographique : « White Smile », « Jerusalem », couleurs déjà utilisées (marine, crème, or). Pas de photo. Texte latin seulement, pour ne pas embarquer une police hébraïque dans l’image.

Retirer `images: ["/photos/hero.jpg"]` des objets `openGraph` et `twitter` de `generatePageMetadata`, sinon la page annonce deux images dont le portrait 2000×3120. L’`alt` localisé reste dans les métadonnées.

Alternative écartée : un PNG commité. Il faudrait un outil d’export, et les deux locales partageraient un fichier figé.

### 4. Schéma : entité dans le layout, FAQ sur l’accueil

Le layout garde un seul script cabinet (`LocalBusiness` + `DentalClinic`, `@id` = origine + `#business`). L’accueil ajoute un second script `FAQPage`.

Les quatre soins dans `BUSINESS.services` gagnent une courte description par locale, reprise du texte déjà publié (implantologie, blanchiment, nettoyage, esthétique). Le composant JSON-LD lit ces champs. Aujourd’hui les quatre offres répètent la phrase d’implantologie.

`geo` est mis à jour seulement après avoir affiché l’adresse dans Google Maps et relevé le pin du 11 Wyndham Deedes. La valeur doit tomber dans la boîte de la spec (latitude 31.760–31.767, longitude 35.218–35.224). Le couple 31.7683, 35.2198 est le centroïde de la ville : ne pas le conserver. Si le pin réel sort de la boîte, ne pas l’arrondir pour passer le test ; mettre la spec à jour avant de livrer.

Ne pas ajouter `openingHours`, `postalCode`, `Review`, `AggregateRating`, ni un identifiant d’ordre. `logo` reste `logo.svg`. Ne pas remplir `image` avec une photo Pexels.

Les questions visibles et le `FAQPage` lisent les mêmes clés `messages`. Cinq questions, pas plus : adresse, implants, rendez-vous, praticien, blanchiment au cabinet. Réponses factuelles déjà présentes dans `llms.txt`, traduites en hébreu. Le bloc FAQ de l’accueil se place après le lieu et avant le bandeau final, pour laisser le hero intact.

### 5. `llms.txt` et `structured-data.json` générés

Supprimer les fichiers statiques `public/llms.txt` et `public/structured-data.json`. Les remplacer par des route handlers qui lisent `BUSINESS` et les descriptions de soins. `Content-Type` : `text/plain` et `application/json`. Les langues annoncées sont le français et l’hébreu. L’anglais disparaît de `availableLanguage` : le site n’a pas de locale `en`.

Un fichier dans `public/` masquerait la route du même chemin. Les deux ne coexistent pas.

### 6. Pages : le minimum pour coller à l’intention

- Services : le `h1` devient une formule du type « Soins dentaires à Jérusalem » / équivalent hébreu, plus seulement « Soins » ou « טיפולים ». Ajouter un titre et un paragraphe pour le nettoyage et pour l’esthétique. Le déroulement en cinq étapes reste sous le titre du blanchiment.
- Tarifs : le `h1` ou le sous-titre nomme le blanchiment dans la locale. Les deux formules restent « sur devis », sans montant.
- Contact : le sous-titre français et le sous-titre hébreu contiennent déjà Jérusalem / `ירושלים`. Les laisser.
- À propos : « Le cabinet » et « המרפאה » nomment déjà le cabinet. Les laisser.
- Accueil : le grand titre du hero ne change pas. La FAQ est une section de plus.

### 7. Polices

Passer les quatre `next/font` de `display: "block"` à `display: "swap"`. Le commentaire actuel cherche à éviter un FOUT différent entre iOS et Android. `swap` peut produire un petit décalage au chargement ; `adjustFontFallback` de `next/font` reste activé. La spec interdit de cacher le texte jusqu’à l’arrivée de la police.

### 8. Robots

Garder `Allow: /` et `Disallow: /api/`. Ne pas ajouter de règles par bot. Le sitemap annoncé utilise `BUSINESS.url`.

## Risks / Trade-offs

- [Le pin Google du numéro 11 sort de la boîte de la spec] → Ne pas publier une coordonnée fausse. Ajuster la spec, puis le code.
- [Next double le slash du canonique] → Contrôler le HTML de `/fr/` et `/fr/services/` avant de considérer la tâche faite.
- [`display: swap` déplace le hero d’une ligne] → Accepter un léger FOUT. Ne pas revenir à `block`.
- [Deux images Open Graph si les métadonnées manuelles restent] → Retirer `hero.jpg` des métadonnées et vérifier qu’un seul `og:image` sort.
- [La FAQ médicale est lue comme une promesse de résultat] → Réutiliser les faits déjà écrits (adresse, qui, comment réserver, implants et blanchiment proposés au cabinet). Pas de taux de réussite.
- [Un domaine arrivera plus tard] → Tout URL absolue passe par `BUSINESS.url`. Le changement de domaine sera un remplacement de cette valeur, plus les redirections, pas une chasse dans les JSON.

## Migration Plan

1. Livrer le helper d’URL, les titres, le sitemap, le schéma, les routes `llms.txt` et `structured-data.json`, l’image de partage, la FAQ et les deux sections de soins ensemble. Les fichiers statiques partent dans le même déploiement que les routes.
2. Après déploiement, ouvrir `/sitemap.xml`, `/robots.txt`, `/fr/`, `/he/`, `/llms.txt` et comparer canonique, `loc`, téléphone et hôte.
3. Rollback : revenir au commit précédent. Aucune donnée persistée.

## Open Questions

Aucune. Le domaine personnalisé, les horaires et le code postal restent hors de ce changement tant que le cabinet ne les fournit pas.
