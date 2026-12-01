# Design

## Context

Le site est un Next.js 14 (App Router, SSG, Tailwind 3, next-intl). Les pages `/fr` et `/he` partagent `Header`, `Footer`, `StickyCTA` et le JSON-LD. L’accueil a déjà la palette marine / crème / or, mais sans photo, avec des chaînes françaises en dur dans le hero et les bénéfices. Les pages services, tarifs, à propos et contact sont un autre site : texte `slate`, coins arrondis, sans le système de l’accueil. `ReviewsSection` existe et n’est pas monté. `BeforeAfterSection` affiche trois placeholders légendés comme des patients réels. `public/` ne contient que le favicon, le logo et les fichiers SEO. Voir `proposal.md` pour le motif.

La référence [Smile LA](https://smilela.com/) a été lue dans le navigateur. Ce qu’on reprend : un hero plein cadre, un titre condensé très grand posé sur la photo, une barre sombre, des sections qui alternent texte et grande image, un seul bouton d’action. Ce qu’on ne reprend pas : le rouge corail, le logo dent, le menu de soins, le bandeau de note Google, les photos du site.

## Goals / Non-Goals

**Goals:**

- Un seul langage visuel pour le cadre, l’accueil et les quatre pages intérieures, en LTR et en RTL.
- Une seule chose mémorable : le hero photographique. Le reste reste calme.
- Des photos locales au dépôt, licence publique, jamais présentées comme le Dr Chiche ou comme un cas patient.

**Non-Goals:**

- Nouvelle dépendance d’animation ou de réservation.
- Refonte des textes métier, des métadonnées ou du schéma JSON-LD, au-delà des titres courts nécessaires aux grands caractères et des textes `alt`.
- Portrait réel du Dr Chiche. Aucune photo de stock ne porte son nom.

## Decisions

### 1. Traduire la référence, ne pas la copier

Le hero reprend la structure observée : photo bord à bord, dégradé sombre du côté du texte, sourcil de lieu, titre condensé, une phrase, deux actions. L’accent reste l’or du cabinet (`gold-500` #C09B3A sur `brand-900` #14224E et crème #F7F4EE). Le bouton principal est or, pas rouge, pas vert. Le vert WhatsApp reste limité à la barre mobile, où il sert de signal connu.

Alternative écartée : adopter le rouge `#EC3013` de Smile LA. Cela collerait la marque à un autre cabinet.

Le sourcil en petites capitales n’existe que sur le hero, parce que la spec le demande. Les autres sections n’ont pas d’étiquette au-dessus du titre. Les numéros n’apparaissent que sur les cinq étapes du blanchiment, qui sont une vraie séquence.

### 2. Typographie

- Français, titres : `Barlow Condensed` via `next/font`, graisse 400, capitales, réservé au hero, aux titres de page et aux boutons. C’est le coup de la référence, utilisé une seule fois par écran.
- Français, texte : Inter, déjà chargé. On ne change pas la police de lecture.
- Hébreu : Heebo, y compris les titres, en graisse 300 et grande taille. Une condensée latine ne couvre pas l’hébreu ; on ne fait pas semblant.
- Playfair est retiré. Un second caractère serif, en plus de la condensée, rendrait la page décorative. L’élégance vient de la photo, du vide et de l’or utilisé rarement.

`display: block` reste sur les polices, pour éviter le décalage iOS déjà commenté dans le layout.

### 3. Rythme de l’accueil

L’ordre, de haut en bas :

1. Hero plein viewport. Texte au début de la ligne (gauche en français, droite en hébreu), visage vers la fin. Action principale : WhatsApp. Action secondaire : lien vers `/about-business`.
2. Bande marine avec les trois soins réels, chacun sur une photo, lien vers `/services`.
3. Bloc bénéfices en deux colonnes : texte puis photo. Pas de cartes identiques, pas de numéros.
4. Bande praticien : le nom Dr Chiche et le texte existant, à côté d’une photo de cabinet clairement illustratif.
5. Les trois avis déjà présents dans les messages, montés ici, intitulés comme commentaires de patients.
6. Invitation Instagram vers `https://www.instagram.com/_white___smile_/`, sans grille avant/après.
7. Lieu : adresse localisée, téléphone, lien Google Maps déjà dans `BUSINESS.social.googleMaps`.
8. Un seul bandeau de clôture. Le second `CTASection` de la page actuelle disparaît.

`BeforeAfterSection` sort de l’arbre. Les chaînes visibles en dur (« Patients », « Pourquoi nous choisir ») passent dans `messages/fr.json` et `messages/he.json`.

### 4. Pages intérieures

Un composant de bandeau court (environ 40 vh), même photo et même titre condensé, puis le contenu actuel restylé :

- Services : les cinq étapes en liste ordonnée, puis durée, sécurité, résultats.
- Tarifs : trois offres, Premium marquée, chaque prix reste « Sur devis » / l’équivalent hébreu. Le bouton ouvre WhatsApp.
- À propos : les cinq sections, puis le bloc lieu existant.
- Contact : la grille actuelle, champs à angles droits et focus or. `handleSubmit` continue d’ouvrir `wa.me` avec nom, téléphone et message. Aucun endpoint.

### 5. Photos

Fichiers dans `public/photos/`, servis par `next/image`. Sujets, choisis à l’implémentation après lecture de la page de licence :

- un portrait sourire, lumière chaude, pour le hero ;
- un intérieur de cabinet lumineux ;
- trois images distinctes pour blanchiment, nettoyage et esthétique, sans acte sanglant.

Chaque fichier est nommé dans `public/photos/CREDITS.md` avec l’URL source, l’auteur et la licence (Unsplash ou Pexels). Le `alt` décrit la scène (« sourire en lumière naturelle ») et ne dit ni « patient du Dr Chiche » ni « avant / après ». Le hero a `priority`. Les autres images sont paresseuses. Objectif : une seule image au-dessus de la ligne de flottaison.

La même photo de hero sert d’image Open Graph, branchée dans `generatePageMetadata` sans modifier les titres ni les descriptions. Le README signale déjà l’absence de `og-image`.

### 6. Direction et accessibilité

Le `dir` du document fait déjà le travail de miroir pour flex et grille. Les alignements nouveaux utilisent `text-start`, `ps` et `pe`, pas `left` / `right`. Le menu mobile est un bouton avec `aria-expanded`. Le focus clavier est un contour or visible. Sous `prefers-reduced-motion`, le hero n’a pas d’apparition animée. Une seule animation ailleurs : l’apparition du titre du hero au chargement.

### 7. Pas de nouvelle librairie

Tailwind et `next/font` suffisent. Pas de Framer Motion, pas de carrousel.

## Risks / Trade-offs

- [Les photos libres restent génériques] → Une série courte, même lumière, même cadrage, et un dégradé marine commun. Mieux qu’un collage.
- [Le titre condensé français et le titre Heebo hébreu ne se ressemblent pas] → Même échelle, même couleur, même place. On n’étire pas l’hébreu pour imiter une condensée.
- [Un visiteur peut lire un portrait de stock comme le Dr Chiche] → Le nom du médecin n’est jamais dans le `alt`, la légende ou le nom de fichier. La légende dit « image d’illustration ».
- [Le hero plein écran pousse le contenu sous le pli] → Le titre, la phrase et le bouton WhatsApp restent dans le premier écran à 1440×900 et à 390×844.
- [Les avis existants sont courts et peut-être fictifs] → On ne les présente pas comme une note Google. On ne les réécrit pas dans ce changement.

## Migration Plan

Changement purement visuel, sans migration de données. L’ordre d’implémentation : jetons et polices, cadre, accueil, pages intérieures, photos et crédits, puis vérification `/fr` et `/he` dans le navigateur. Retour arrière : revenir au commit précédent. Aucun contenu de `lib/business.ts` n’a à être migré.

## Open Questions

Aucune. Le choix exact des fichiers Unsplash ou Pexels se fait à l’implémentation, sous la contrainte de licence déjà écrite dans les specs.
