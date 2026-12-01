# Tasks

## 1. Fondation visuelle

- [x] 1.1 Charger `Barlow Condensed` pour les titres français, retirer Playfair, et laisser Heebo porter les titres hébreux. Vérifier dans le navigateur que `/fr` utilise Barlow Condensed sur le hero et que `/he` utilise Heebo.
- [x] 1.2 Ajouter dans `globals.css` le contour de focus or et l’annulation de l’animation du hero sous `prefers-reduced-motion`. Vérifier que les deux règles sont présentes et qu’aucun paquet d’animation n’a été ajouté à `package.json`.
- [x] 1.3 Ajouter dans `messages/fr.json` et `messages/he.json` les titres courts, les `alt` et la légende « image d’illustration », avec les mêmes clés des deux côtés. Vérifier que les deux fichiers se parsents et que les `alt` ne contiennent ni « Dr Chiche » ni « avant / après ».

## 2. Photographies publiques

- [x] 2.1 Télécharger dans `public/photos/` un portrait hero, un intérieur de cabinet et trois images de soins, chacun depuis Unsplash ou Pexels, après lecture de la licence. Écrire `public/photos/CREDITS.md` avec l’URL, l’auteur et la licence de chaque fichier. Vérifier qu’aucune URL ne pointe vers smilela.com ou Instagram, et que chaque fichier du dossier est listé.
- [x] 2.2 Brancher la photo de hero comme image Open Graph dans `generatePageMetadata`, sans changer les titres ni les descriptions. Vérifier qu’un titre de page existant, par exemple celui de l’accueil français, est inchangé et que la balise d’image est présente.

## 3. Cadre du site

- [x] 3.1 Reconstruire l’en-tête sombre : cinq liens vers les routes actuelles, changement de langue, appel et WhatsApp, menu mobile avec `aria-expanded`. Vérifier sur `/fr/services` que le passage en hébreu ouvre `/he/services`, et que le menu étroit contient les cinq liens, la langue, l’appel et WhatsApp.
- [x] 3.2 Reconstruire le pied de page avec le nom, l’adresse localisée et 054-2064625. Vérifier que `/fr` affiche « 11 Wyndham Deedes St » et que `/he` affiche « וינדהם דידס 11 ».
- [x] 3.3 Garder la barre fixe d’appel et de WhatsApp sous 768 px, avec le vert limité à cette barre. Vérifier à 390 px de large que les deux actions sont visibles et que le bouton d’en-tête large n’est pas rouge.
- [x] 3.4 Confirmer que le JSON-LD du cabinet est toujours rendu. Vérifier sur `/fr` et `/he` la présence d’un script `application/ld+json` qui nomme White Smile Dental Clinic.

## 4. Accueil

- [x] 4.1 Remplacer le hero par la photo plein cadre, le sourcil de lieu, le grand titre, une phrase, le lien WhatsApp et un lien vers `/about-business`. Retirer les compteurs. Vérifier à 1440×900 et à 390×844 que le titre, la phrase et WhatsApp sont dans le premier écran, et que « 500+ » et « 10+ » sont absents.
- [x] 4.2 Composer la suite : trois soins, bénéfices sans numéros, bande Dr Chiche, trois avis existants, invitation Instagram, lieu, un seul bandeau final. Retirer `BeforeAfterSection` de la page. Vérifier qu’il n’y a pas de grille avant/après, que les seuls soins nommés sont blanchiment, nettoyage et esthétique, et que le lien Instagram et le lien Google Maps répondent.
- [x] 4.3 Aligner le hero hébreu avec `text-start` et la direction du document. Vérifier sur `/he` que le texte du hero est du côté du début de lecture et qu’aucun `alt` ne présente la photo comme un patient.

## 5. Pages du cabinet

- [x] 5.1 Ajouter le bandeau court partagé et restyler la page services en conservant les cinq étapes, la durée, la sécurité et les résultats. Vérifier sur `/fr/services` et `/he/services` que les cinq étapes sont dans l’ordre et qu’aucun soin importé (implants, aligneurs, urgence) n’apparaît.
- [x] 5.2 Restyler les trois offres sans afficher de prix chiffré. Vérifier sur `/fr/pricing` que Basic, Premium et Ultra Whitening affichent « Sur devis » et que le bouton ouvre WhatsApp.
- [x] 5.3 Restyler la page à propos en gardant les cinq sections puis le bloc lieu. Vérifier sur `/fr/about-business` et `/he/about-business` la présence de « Qui » / l’équivalent hébreu, du Dr Chiche et de la Mochava Guermanit.
- [x] 5.4 Restyler le formulaire de contact sans changer son envoi. Vérifier en soumettant un nom, un téléphone et un message que WhatsApp s’ouvre avec ces trois champs et qu’aucune requête n’est envoyée vers une nouvelle API. Vérifier aussi que l’adresse, le 054-2064625 et Instagram sont visibles.

## 6. Vérification d’ensemble

- [x] 6.1 Lancer `npm run lint` et `npm run build`. Vérifier que les deux commandes se terminent sans erreur.
- [x] 6.2 Parcourir dans le navigateur l’accueil, les services, les tarifs, à propos et le contact, en `/fr` et en `/he`, à 1440 px et à 390 px. Vérifier qu’aucune requête d’image ne part vers smilela.com, que le cadre et les pages partagent la même palette, et que le hero ne s’anime pas quand `prefers-reduced-motion` est actif.

## Workflow follow-up

- Archiver le changement une fois la revue satisfaite.
- Vérifier le résultat archivé.
