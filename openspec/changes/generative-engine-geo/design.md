# Design

## Context

Voir `proposal.md` pour le motif, et les specs `direct-answers`, `visible-faq`, `llm-citation-files` pour le comportement attendu.

Le site est Next.js avec `trailingSlash: true`. Les locales sont `fr` et `he`. `absoluteLocaleUrl` produit déjà `https://white-smile-tau.vercel.app/{locale}/` et `https://white-smile-tau.vercel.app/{locale}{path}/`. L’accueil affiche cinq questions (`faq.items`) et un `FAQPage` lu sur ces clés. `app/llms.txt/route.ts` sert une fiche sans ces réponses. `public/llms.txt` et `public/structured-data.json` ne sont pas sur le disque ; les routes du même nom sont donc celles qui répondent. Le schéma du layout a déjà un `employee` `Dr Chiche`, avec `Chirurgien-dentiste` ou `רופא שיניים`. Il n’y a pas de date de contenu dans le dépôt. Le sitemap n’a pas de `lastmod`.

L’implantologie et le blanchiment sont déjà deux blocs sur `/services/`. On les garde là.

## Goals / Non-Goals

**Goals:**

- Une seule lecture des messages pour la page, le `FAQPage`, `llms.txt` et le miroir.
- Des URL de miroir stables, avec le slash final que Next impose déjà.
- L’implantologie et le blanchiment cités par deux ancres différentes sur la page services.

**Non-Goals:**

- Nouvelle page HTML, entrée de sitemap, ou `lastmod`.
- Réécriture des cinq réponses d’accueil, des trois avis, des canoniques, du pin, ou du schéma cabinet déjà livré.
- Diplôme, horaire, code postal, note, prix, ou anglais comme langue du site.

## Decisions

### 1. Les chaînes vivent dans les messages, les réponses existantes ne sont pas recopiées

Les questions nouvelles sont des clés. Une réponse déjà publiée reste la clé qui l’affiche aujourd’hui. Le `FAQPage`, le paragraphe et `llms.txt` lisent cette clé. On ne crée pas une seconde phrase pour le même fait.

Accueil, sous le `h1` visuel inchangé (`visual.heroTitle`) :

- Une phrase nouvelle, seule prose ajoutée au hero : le Dr Chiche reçoit à la colonie allemande, à Jérusalem, pour les quatre soins déjà nommés.
- La deuxième phrase est exactement `faq.items.2.a` (téléphone ou WhatsApp, `054-2064625`).
- Les cinq `faq.items` restent les cinq paires actuelles, français et hébreu.

Le bloc lieu prend son titre et son premier paragraphe dans `faq.items.0` (la question d’adresse et sa réponse). L’adresse plus longue et la carte restent ensuite. Le bloc praticien prend son titre et son premier paragraphe dans `faq.items.3`. Le texte déjà publié dans `aboutPage.who` peut suivre, il ne remplace pas cette réponse.

Services. Le premier paragraphe sous le `h1` est une phrase qui dit que les quatre soins sont assurés au cabinet, à Jérusalem. Chaque soin garde son paragraphe actuel :

| Ancre | Question (nouvelle) | Réponse (clé actuelle) |
| --- | --- | --- |
| `#implantology` | l’implantologie est-elle proposée ici | `servicesPage.implantology.text` |
| `#whitening` | comment se déroule le blanchiment au cabinet | `servicesPage.duration.text` |
| `#cleaning` | le nettoyage est-il assuré au cabinet | `servicesPage.cleaning.text` |
| `#aesthetic` | l’esthétique dentaire est-elle proposée au cabinet | `servicesPage.aesthetic.text` |

Les ancres sont latines et identiques en français et en hébreu. Le paragraphe de `#whitening` est la phrase des deux séances. Les étapes, la sécurité et les résultats restent dans cette section, après cette phrase. Le titre de la section est la question. On ne crée pas `/implantologie/` ni `/blanchiment/`.

Tarifs. Deux questions, aucun montant. La première réponse est la concaténation des clés déjà là : nom puis `Sur devis` / `לפי הצעת מחיר` pour le laser, puis pour le kit. La seconde réponse est exactement `pricingPage.consultation`. Le premier paragraphe sous le `h1` est ces deux réponses, dans cet ordre.

À propos. On sépare la première phrase déjà écrite de la suite, sans changer les mots :

- qui reçoit : première phrase de `aboutPage.who.text` ;
- pour qui : première phrase de `aboutPage.authority.text`.

Ces deux phrases sont le premier paragraphe sous le `h1`, puis les deux réponses du `FAQPage`. Le reste des paragraphes suit. Pas de troisième question d’adresse : la page d’accueil reste la source de l’adresse.

Contact. Question propre « comment écrire ou appeler », réponse exactement `faq.items.2.a`. Question d’adresse et réponse exactement `faq.items.0`. Le premier paragraphe sous le `h1` est ces deux réponses. Le formulaire et `getFullAddress` restent le détail, après.

Les trois avis et les `alt` actuels ne changent pas. On ne monte pas le texte `beforeAfter`, qui parle de patients du cabinet alors que les fichiers sont des photos Pexels.

### 2. Un objet de citation, quatre sorties

Un module partagé, appelé avec la locale, construit pour chaque page : le titre, la réponse courte, les paires question / réponse, l’URL HTML canonique (`absoluteLocaleUrl`), les ancres services, l’URL du miroir. Les pages, `FaqSection`, `llms.txt` et les miroirs consomment cet objet. `FaqSection` reçoit les paires déjà résolues et écrit le texte visible et le `FAQPage` depuis ce tableau. Pas de second composant FAQ.

Les pages intérieures montent ce bloc. Le layout garde le schéma cabinet seul. On n’ajoute pas `dateModified`. On ne touche pas à `employee` : le nom et la fonction publiés y sont déjà. On n’ajoute pas de champ.

### 3. URL des miroirs

`trailingSlash: true` redirige une URL sans slash. Le miroir canonique a donc le slash final. Il n’est pas l’URL HTML.

| Page HTML | Miroir |
| --- | --- |
| `/{locale}/` | `/{locale}/index.md/` |
| `/{locale}/services/` | `/{locale}/services.md/` |
| `/{locale}/pricing/` | `/{locale}/pricing.md/` |
| `/{locale}/contact/` | `/{locale}/contact.md/` |
| `/{locale}/about-business/` | `/{locale}/about-business.md/` |

Exemple : `https://white-smile-tau.vercel.app/fr/services.md/`.

Chaque miroir est un route handler `text/plain; charset=utf-8` qui écrit, dans cet ordre : le titre, la réponse courte, les questions et réponses, l’URL HTML canonique. Le corps vient de l’objet de citation, pas d’un fichier markdown commité.

Alternative écartée : `/fr/services/md/`. Moins lisible pour un assistant, et ce n’est pas l’URL en `.md` demandée. Alternative écartée : une page HTML de plus. Les deux sujets sont déjà séparés sur `/services/`.

`llms.txt` garde les lignes d’identité actuelles (nom, téléphone `+972-54-206-4625`, rue, pin, langues `fr, he`) et ajoute, par locale et par page, la réponse courte, les paires, l’URL HTML avec slash final, les URL d’ancre pour les quatre soins, et l’URL du miroir. Il ne recopie pas les trois avis.

Chaque page HTML déclare `alternates.types['text/plain']` vers son miroir. Le canonique et le hreflang déjà produits ne changent pas. Le sitemap n’énumère pas les miroirs : ce ne sont pas des pages HTML.

### 4. Rien dans `public/` devant ces routes

Au moment de ce plan, `public/llms.txt` et `public/structured-data.json` sont absents. S’ils réapparaissent, les supprimer dans ce changement : Next sert le fichier de `public/` à la place de la route, et les réponses ne sortent jamais. Ne pas les recréer. Ne pas modifier `openspec/changes/production-seo/`.

### 5. Robots nommés, règle générale inchangée

`app/robots.ts` garde `Allow: /` et `Disallow: /api/` pour `*`. Il ajoute une règle `Allow: /` pour GPTBot, Google-Extended, PerplexityBot et ClaudeBot. Pas de `Disallow` sur `/fr`, `/he`, ni sur les miroirs.

## Risks / Trade-offs

- [Un fichier `public/llms.txt` masque la route] → Le vérifier au début du travail et ne pas le remettre.
- [Next ajoute un second slash ou ne route pas `.md`] → Demander `/{locale}/services.md/` et contrôler un `200` `text/plain`. Si la plateforme refuse le point, s’arrêter et changer cette décision avant de livrer une autre forme d’URL.
- [La réponse courte réécrit une des cinq réponses] → La deuxième phrase de l’accueil, et les réponses contact d’appel et d’adresse, sont les clés `faq`, pas une phrase nouvelle.
- [Le blanchiment et l’implant partagent encore un paragraphe] → L’ancre `#whitening` affiche `duration.text`, `#implantology` affiche `implantology.text`.
- [Une date de build devient `dateModified` ou `lastmod`] → Ne pas en émettre. Le sitemap reste celui déjà livré.
- [Le hero à deux phrases décale la mise en page] → Garder le `h1` et le paragraphe sous lui. Ne pas ajouter de bloc au-dessus du titre.

## Migration Plan

1. Brancher l’objet de citation, les paragraphes, les questions, les miroirs et le `llms.txt` enrichi dans le même déploiement que la suppression éventuelle d’un fichier `public/` homonyme.
2. Après coup, comparer une réponse de page, son `FAQPage`, son miroir et le bloc correspondant de `/llms.txt`.
3. Retour arrière : revenir au commit précédent. Rien n’est persisté hors du déploiement.
