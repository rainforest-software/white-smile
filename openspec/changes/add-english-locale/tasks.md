# Tasks

## 1. Catalogue anglais

- [x] 1.1 Créer `messages/en.json` avec exactement les mêmes clés que `messages/fr.json`. Rédiger un anglais clinique naturel selon le glossaire de `design.md` (clinic, German Colony, Jerusalem, dental implants, teeth whitening, dental cleaning, cosmetic dentistry, quote on request, whitening trays, dental assistant, Dentist). Ne pas traduire Dr Chiche, White Smile, `11 Wyndham Deedes St`, `054-2064625` ni `@_white___smile_`. Garder les auteurs Sarah M., David L. et Rachel K. avec la note 5. La phrase `aboutPage.authority.lead` accueille les habitants de Jérusalem, les visiteurs et les patients anglophones. Les deux prix restent « Quote on request », sans montant. Vérifier avec un script Node que les chemins de clés de `en.json` et `fr.json` sont identiques, et que `en.json` ne contient ni `Accueil`, ni `colonie`, ni `devis`, ni `francophones`, ni `implantology`, ni `dental aesthetics`.
- [x] 1.2 Relire `messages/en.json` à voix haute contre `messages/fr.json` : chaque phrase dit la même chose, aucune promesse nouvelle (horaire, diplôme, code postal, prix). Vérifier que `git diff -- messages/fr.json messages/he.json` est vide.

## 2. Locale et fiche cabinet

- [x] 2.1 Passer `LOCALES` à `["fr", "en", "he"]` et laisser `DEFAULT_LOCALE` à `"fr"`. Dans `i18n/request.ts`, accepter toute locale de `routing.locales`. Étendre le matcher de `middleware.ts` à `fr|he|en`. Faire itérer `LanguageSwitcher` sur `LOCALES`, avec les libellés `FR`, `EN` et `עב`. Vérifier que le sélecteur affiche ces trois libellés dans cet ordre et que `/en/services` sans slash redirige vers `/en/services/`.
- [x] 2.2 Ajouter dans `lib/business.ts` les champs anglais prévus par `design.md` (`nameEn`, `descriptionEn`, `appointmentNote.en`, `nameEn` et `descriptionEn` de chaque soin). Les quatre descriptions de soins et la description du cabinet sont copiées telles quelles depuis `messages/en.json`, sans reformulation. `getFullAddress("en")` rend `11 Wyndham Deedes St, Jerusalem, Israel`. `getFullAddressWithNeighborhood("en")` rend `11 Wyndham Deedes St, German Colony, Jerusalem`. `getBusinessName("en")` reste `White Smile Dental Clinic`. Vérifier ces trois retours par un appel direct, et vérifier que les descriptions anglaises des soins sont égales aux textes visibles correspondants du catalogue.

## 3. Signaux de recherche

- [x] 3.1 Dans `generatePageMetadata`, mapper la locale Open Graph : `fr` → `fr_FR`, `en` → `en_US`, `he` → `he_IL`. Ne pas changer l’image de partage. Vérifier dans le HTML de `/en/` que `og:locale` est `en_US`, que `og:url` et le canonique sont `https://white-smile-tau.vercel.app/en/`, et que les `hreflang` `fr`, `he`, `en` et `x-default` pointent vers `/fr/`, `/he/`, `/en/` et `/fr/`.
- [x] 3.2 Vérifier dans le HTML de `/fr/services/` et `/he/` que le canonique français ou hébreu n’a pas bougé, que `x-default` pointe encore vers le français, et que `en` est présent. Vérifier que `/sitemap.xml` contient `https://white-smile-tau.vercel.app/en/services/` avec les alternates `fr`, `he`, `en` et `x-default`, et qu’il ne contient ni `lastmod` ni `.md`.

## 4. Citations et données structurées

- [x] 4.1 Importer le catalogue `en` dans `lib/citations.ts` et choisir les textes de `JsonLd` par locale, plus par le test « hébreu sinon français ». Le `jobTitle` anglais est `Dentist`. Le catalogue d’offres et les quatre soins de la page `/en/` sont en anglais. Ne pas émettre `Review` ni `AggregateRating`. Vérifier le JSON-LD de `/en/` : description anglaise, `jobTitle` `Dentist`, téléphone `+972-54-206-4625`, rue `11 Wyndham Deedes St`, et absence de `Review`.
- [x] 4.2 Dériver `languages:` de `routing.locales` et ajouter une ligne `en:` par soin dans `formatLlmsTxt`. `availableLanguage` de `/structured-data.json` inclut French, Hebrew et English, avec un nom et une description anglais pour chaque soin, sans retirer le français ni l’hébreu. Ne pas créer `public/llms.txt` ni `public/structured-data.json`. Vérifier que `/llms.txt` contient `languages: fr, en, he`, `+972-54-206-4625`, `11 Wyndham Deedes St`, `https://white-smile-tau.vercel.app/en/` et `https://white-smile-tau.vercel.app/en/services/#implantology` suivi de la réponse anglaise.
- [x] 4.3 Vérifier que `/en/services.md/` est du texte anglais qui contient la réponse courte, les quatre soins et `https://white-smile-tau.vercel.app/en/services/`, que le HTML de `/en/services/` a un alternate `text/plain` vers `https://white-smile-tau.vercel.app/en/services.md/` sans changer le canonique, et que `/de/services.md/` répond 404.

## 5. Parcours complet

- [x] 5.1 Lancer le site et parcourir `/en/`, `/en/services/`, `/en/pricing/`, `/en/contact/` et `/en/about-business/` : langue `en`, sens gauche à droite, navigation anglaise, téléphone `054-2064625`, German Colony, aucun libellé français. Depuis `/fr/services/`, le lien `EN` ouvre `/en/services/`. `/fr/` et `/he/` restent dans leur langue, l’hébreu en `rtl`. `npm run build` se termine sans erreur.
