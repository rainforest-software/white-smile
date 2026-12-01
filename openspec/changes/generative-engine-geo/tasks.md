# Tasks

## 1. Source unique

- [x] 1.1 Confirmer que `public/llms.txt` et `public/structured-data.json` sont absents. S’ils sont présents, les supprimer dans ce changement et ne pas les recréer. Vérifier avec un test d’existence que les deux chemins sont absents, et que le diff ne touche pas `openspec/changes/production-seo/`.
- [x] 1.2 Ajouter dans `messages/fr.json` et `messages/he.json` la phrase d’accueil (Dr Chiche, colonie allemande, Jérusalem, quatre soins) et les questions nouvelles des services, des tarifs, de la page à propos et du contact. Laisser les cinq paires `faq.items` inchangées, et faire pointer les réponses de contact et la seconde phrase d’accueil vers ces paires. Séparer la première phrase déjà écrite de `aboutPage.who` et de `aboutPage.authority` sans en changer les mots. Vérifier en lisant les deux JSON que les cinq questions et réponses françaises et hébraïques du spec `visible-faq` sont toujours là, caractère pour caractère, et qu’aucune clé nouvelle ne contient un montant, un horaire ou un diplôme.

## 2. Réponse en tête des pages

- [x] 2.1 Sous le `h1` de l’accueil, afficher la phrase nouvelle puis exactement `faq.items.2.a`. Donner au bloc lieu le titre et le premier paragraphe de `faq.items.0`, et au bloc praticien ceux de `faq.items.3`. Ne pas changer le `h1`. Vérifier sur `/fr/` et `/he/` que le `h1` est toujours le titre visuel actuel, que le premier paragraphe après lui contient le téléphone `054-2064625` et Jérusalem ou `ירושלים`, et que le titre du lieu est `Où se trouve le cabinet à Jérusalem ?` ou `איפה המרפאה בירושלים?`.
- [x] 2.2 Sur les services, mettre la phrase des quatre soins dans le premier paragraphe après le `h1`. Poser les ancres `#implantology`, `#whitening`, `#cleaning` et `#aesthetic`, avec un titre qui contient `?` et le paragraphe déjà publié (`implantology.text`, `duration.text`, `cleaning.text`, `aesthetic.text`). Laisser les étapes du blanchiment après la phrase des deux séances. Vérifier sur `/fr/services/` et `/he/services/` que les paragraphes `#implantology` et `#whitening` diffèrent, que le blanchiment contient `blanchiment` ou `הלבנ` et ne décrit pas la pose d’implants, et que les quatre titres de soin sont des questions.
- [x] 2.3 Sur les tarifs, mettre comme premier paragraphe les deux noms de formule suivis de leur libellé « sur devis » / `לפי הצעת מחיר`, puis exactement `pricingPage.consultation`. Vérifier sur `/fr/pricing/` et `/he/pricing/` que ce paragraphe ne contient aucun prix en chiffres, et que les deux cartes restent « Sur devis » ou `לפי הצעת מחיר`.
- [x] 2.4 Sur la page à propos, mettre comme premier paragraphe la première phrase de « qui reçoit » puis celle de « pour qui ». Vérifier sur `/fr/about-business/` et `/he/about-business/` que ce paragraphe nomme le Dr Chiche et son assistante, et les habitants de Jérusalem, les visiteurs et les francophones.
- [x] 2.5 Sur le contact, mettre comme premier paragraphe exactement `faq.items.2.a` puis `faq.items.0.a`. Vérifier sur `/fr/contact/` et `/he/contact/` que l’adresse visible de la question est la réponse d’adresse de l’accueil, et que la réponse « écrire ou appeler » contient la réponse de rendez-vous de l’accueil.

## 3. FAQPage identique au texte visible

- [x] 3.1 Faire émettre par un seul composant, à partir des paires déjà résolues, le texte visible et un seul `FAQPage`. L’accueil garde les cinq paires, sans sixième. Les services utilisent les quatre paragraphes d’ancre. Les tarifs, la page à propos et le contact utilisent leurs propres paires. Le schéma cabinet du layout reste un `DentalClinic`, pas un `FAQPage`. Vérifier sur `/fr/` et `/he/` que les cinq paires du spec sont à la fois dans le HTML et dans le `FAQPage`, et sur `/fr/services/`, `/he/services/`, `/fr/pricing/`, `/he/pricing/`, `/fr/about-business/`, `/he/about-business/`, `/fr/contact/` et `/he/contact/` que chaque `acceptedAnswer` est égal au texte visible de cette question. Vérifier qu’aucun `FAQPage` ne contient le texte des avis de Sarah M., David L. ou Rachel K.

## 4. llms.txt et miroirs

- [x] 4.1 Servir les dix miroirs en `text/plain; charset=utf-8` aux URL du design (`/fr/index.md/`, `/fr/services.md/`, `/fr/pricing.md/`, `/fr/contact.md/`, `/fr/about-business.md/`, et les cinq URL `/he/…`). Le corps, produit par le même objet que la page, contient dans l’ordre le titre, la réponse courte, les questions et réponses, et l’URL HTML canonique avec slash final. Vérifier qu’un `GET` de `/fr/services.md/` et de `/he/contact.md/` répond `200`, que le corps contient la réponse courte de la page et `https://white-smile-tau.vercel.app/fr/services/` ou `https://white-smile-tau.vercel.app/he/contact/`, et que l’URL sans slash redirige vers l’URL avec slash.
- [x] 4.2 Étendre `/llms.txt` sans retirer le téléphone `+972-54-206-4625`, la rue `11 Wyndham Deedes St` ni `Dr Chiche`. Y ajouter, pour les dix pages, la réponse courte, les paires, l’URL HTML avec slash final, et l’URL du miroir. Pour les services, y mettre `#implantology`, `#whitening`, `#cleaning` et `#aesthetic` avec le paragraphe de l’ancre. Ne pas y copier les trois avis, ni `dateModified`, ni l’anglais comme langue du site. Vérifier que le fichier contient `https://white-smile-tau.vercel.app/fr/`, `https://white-smile-tau.vercel.app/he/`, les quatre chemins intérieurs des deux locales avec slash final, `https://white-smile-tau.vercel.app/fr/services/#implantology` et `https://white-smile-tau.vercel.app/fr/services/#whitening`, et la question française `Où se trouve le cabinet à Jérusalem ?`.
- [x] 4.3 Ajouter sur chaque page HTML un lien `text/plain` vers son miroir, sans modifier le canonique ni le hreflang. Ne pas ajouter ces miroirs au sitemap et ne pas y remettre de `lastmod`. Vérifier sur `/fr/services/` que le canonique reste `https://white-smile-tau.vercel.app/fr/services/` et qu’un alternate `text/plain` pointe vers `https://white-smile-tau.vercel.app/fr/services.md/`. Vérifier que `/sitemap.xml` ne contient ni `lastmod` ni `.md`.

## 5. Robots, identité, photos

- [x] 5.1 Dans `app/robots.ts`, ajouter `Allow: /` pour GPTBot, Google-Extended, PerplexityBot et ClaudeBot, en gardant `Allow: /` et `Disallow: /api/` pour `*`. Vérifier que `/robots.txt` nomme ces quatre agents avec une autorisation, autorise `/`, interdit `/api/`, et n’interdit ni `/fr` ni `/he`.
- [x] 5.2 Ne pas ajouter `dateModified`, `datePublished`, d’horaire, de code postal, de note, de `Review` ou de diplôme. Laisser le bloc `employee` tel qu’il est (`Dr Chiche`, `Chirurgien-dentiste` ou `רופא שיניים`). Ne pas changer les trois avis ni les `alt`. Ne pas afficher le texte `beforeAfter`. Vérifier sur `/fr/` et `/he/` que le JSON-LD du cabinet n’a pas ces champs interdits, que les trois noms d’avis français sont encore visibles, et qu’aucun `alt` ni légende de photo ne contient `Dr Chiche` ou `patient`. Vérifier que `/llms.txt` ne contient pas le texte de ces trois avis.

## 6. Intégration

- [x] 6.1 Lancer `npm run lint` et `npm run build`. Vérifier que les deux commandes se terminent sans erreur.
- [x] 6.2 Avec le serveur local, pour `/fr/` et `/he/services/`, comparer la réponse courte du HTML, le `FAQPage`, le miroir et le bloc `/llms.txt`. Vérifier que c’est la même chaîne, et que le paragraphe d’implantologie n’est pas celui du blanchiment.

## Workflow follow-up

- Archiver le changement seulement quand l’utilisateur le demande, après revue.
- Ne pas appliquer ce plan dans le même fil que sa rédaction.
