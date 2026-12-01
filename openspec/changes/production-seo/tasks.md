# Tasks

## 1. URL canoniques et métadonnées

- [x] 1.1 Ajouter un helper d’URL absolue avec slash final (`/{locale}/` pour l’accueil, `/{locale}{path}/` sinon) basé sur `BUSINESS.url`, et brancher `generatePageMetadata` dessus. Vérifier dans le HTML de `/fr/` et `/fr/services/` un seul canonique, égal à `https://white-smile-tau.vercel.app/fr/` et `https://white-smile-tau.vercel.app/fr/services/`, avec `hreflang` `fr`, `he` et `x-default` vers le français.
- [x] 1.2 Remplacer les titres de `metadata` dans `messages/fr.json` par ceux du design, et écrire les équivalents hébreux (soin ou lieu d’abord, 60 caractères maximum en `String.length`). Mesurer les dix titres et les dix descriptions en script : chaque titre ≤ 60, chaque description ≤ 160, aucun doublon dans une même locale.
- [x] 1.3 Retirer la balise `keywords`. Vérifier que le HTML de `/fr/` et `/he/` ne contient pas `name="keywords"`.
- [x] 1.4 Réécrire `app/sitemap.ts` avec le même helper, les dix URL, les alternates `fr`, `he` et `x-default`, sans `lastmod`. Vérifier que `/sitemap.xml` contient `/fr/services/` et `/he/services/` et ne contient pas ces chemins sans slash final.
- [x] 1.5 Garder `Allow: /` et `Disallow: /api/` dans `app/robots.ts`, sans règle contre GPTBot, Google-Extended, PerplexityBot ou ClaudeBot, et un sitemap sur `BUSINESS.url`. Vérifier le corps de `/robots.txt`.

## 2. Entité du cabinet

- [x] 2.1 Relever le pin Google Maps de « 11 Wyndham Deedes St, Jerusalem » et l’écrire dans `BUSINESS.geo` seulement s’il est dans la boîte latitude 31.760–31.767 et longitude 35.218–35.224. Vérifier que le JSON-LD de `/fr/` n’a plus 31.7683 / 35.2198 et que les nouvelles valeurs sont dans la boîte. Si le pin réel sort de la boîte, arrêter et mettre la spec à jour avant de continuer.
- [x] 2.2 Ajouter sur chaque soin de `BUSINESS.services` une description française et une description hébraïque qui nomme ce soin, reprises du texte déjà publié. Vérifier dans le JSON-LD de `/fr/` que la description du blanchiment est différente de celle de l’implantologie et qu’elle parle de blanchiment.
- [x] 2.3 Limiter le script du layout au cabinet (`DentalClinic`, `@id` origine + `#business`, téléphone `+972-54-206-4625`, rue `11 Wyndham Deedes St`). Ne pas émettre `openingHours`, `postalCode`, `Review`, `AggregateRating`, ni une image dont l’URL finit par `hero.jpg`, `whitening.jpg`, `cleaning.jpg` ou `aesthetic.jpg`. Vérifier ce script sur `/fr/` et `/he/`, et que les trois noms d’avis français restent visibles sur `/fr/` sans apparaître dans le JSON-LD.

## 3. Fichiers machine-readable

- [x] 3.1 Supprimer `public/llms.txt` et `public/structured-data.json`. Servir ces chemins par des routes qui lisent `BUSINESS` et les descriptions de soins. Vérifier que `/llms.txt` est du `text/plain` contenant l’hôte et `+972-54-206-4625`, que `/structured-data.json` est du JSON avec les quatre soins, et qu’aucun des deux ne présente l’anglais comme langue du site.

## 4. Partage et polices

- [x] 4.1 Ajouter `opengraph-image` et `twitter-image` par locale, 1200×630, texte « White Smile » et « Jerusalem », sans photo. Retirer `/photos/hero.jpg` des métadonnées Open Graph et Twitter. Vérifier qu’un seul `og:image` sort sur `/fr/`, que la réponse image fait 1200×630 pixels, et que l’URL n’est pas `hero.jpg`.
- [x] 4.2 Passer les quatre polices du layout de `display: "block"` à `display: "swap"`. Vérifier qu’aucun `display: "block"` ne reste sur ces appels `next/font`.

## 5. Pages

- [x] 5.1 Changer le `h1` de services pour qu’il ne soit plus seulement « Soins » ou « טיפולים », et ajouter un titre plus un paragraphe pour le nettoyage et pour l’esthétique, dans les deux locales. Laisser les cinq étapes sous le titre du blanchiment. Vérifier sur `/fr/services/` et `/he/services/` un seul `h1`, quatre soins distincts, et les étapes encore présentes.
- [x] 5.2 Faire nommer le blanchiment par le `h1` ou le sous-titre des tarifs, dans les deux locales, sans ajouter de montant. Vérifier sur `/fr/pricing/` et `/he/pricing/` le mot blanchiment ou הלבנה, « sur devis » / l’équivalent, et l’absence d’un prix en shekels.
- [x] 5.3 Ajouter sur l’accueil, après le lieu et avant le bandeau final, cinq questions visibles (adresse, implants, rendez-vous, praticien, blanchiment au cabinet) dans les deux locales, et un script `FAQPage` uniquement sur l’accueil, repris des mêmes chaînes. Vérifier sur `/fr/` et `/he/` que le texte visible et le JSON-LD coïncident, et que `/fr/contact/` ne contient pas de `FAQPage`.

## 6. Intégration

- [x] 6.1 Lancer `npm run lint` et `npm run build`. Vérifier que les deux commandes se terminent sans erreur.
- [x] 6.2 Avec le serveur local, contrôler `/`, `/fr`, `/fr/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/fr/`, `/he/`, `/fr/services/`, `/fr/pricing/`, `/fr/contact/` et `/fr/about-business/`. Vérifier la redirection vers le slash, l’alignement sitemap / canonique, un seul `h1` par page, et l’absence de `keywords`.

## Workflow follow-up

- Archiver le changement quand l’utilisateur le demande, après revue.
- Soumettre `sitemap.xml` dans Google Search Console lorsque le cabinet a accès à la propriété. Ce dépôt ne contient pas de jeton de vérification.
