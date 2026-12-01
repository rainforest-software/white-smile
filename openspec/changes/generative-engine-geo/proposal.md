# Proposal

## Why

Un assistant qui répond à « dentiste à Jérusalem », « implantologie à Jérusalem » ou « blanchiment dentaire à Jérusalem » ne peut citer White Smile que si la même réponse figure dans le texte visible, dans le JSON-LD de la page, et dans `llms.txt`, avec l’adresse, le téléphone, la langue et l’URL canonique. Aujourd’hui la page d’accueil affiche cinq questions, mais `llms.txt` reste une fiche (nom, téléphone, adresse, pin, quatre soins, dix URL) sans ces réponses. Les pages intérieures n’ont pas de réponse en tête, et l’implantologie et le blanchiment ne sont pas des réponses séparées qu’un assistant peut citer sans les mélanger.

## What Changes

- Mettre une réponse courte en tête de l’accueil, des services, des tarifs, de la page à propos et du contact, en français et en hébreu. Le grand titre visuel de l’accueil reste. Le détail vient après la réponse. Les titres de section qui portent une question sont formulés comme la question.
- Garder les cinq questions déjà traduites de l’accueil comme seule source de ces cinq réponses. Les recopier telles quelles dans `llms.txt`, avec l’URL canonique de l’accueil. Ne pas ajouter un second bloc qui dirait autre chose.
- Ajouter, sur les pages qui ont déjà de quoi répondre, un petit groupe de questions propres : les quatre soins sur les services, les deux formules de blanchiment sur devis (aucun montant), qui reçoit et pour qui sur la page à propos, comment écrire ou appeler et l’adresse sur le contact. Le `FAQPage` de la page reprend exactement ce texte visible. Une page sans ces questions n’a pas de `FAQPage`.
- Laisser l’implantologie et le blanchiment sur `/services/`, dans des sections déjà séparées, avec un titre-question, une réponse directe et une ancre stable. Pas de nouvelles pages HTML : les deux sujets ne partagent pas le même paragraphe.
- Servir, pour chaque page publique et chaque langue, un miroir en texte brut généré depuis les mêmes messages que la page. `llms.txt` liste ces miroirs et les URL canoniques, réponses comprises.
- Citer le Dr Chiche et son assistante, au 11 Wyndham Deedes, colonie allemande, Jérusalem, au `+972-54-206-4625`, en français et en hébreu seulement. Relier au besoin cette personne au cabinet avec le nom et la fonction déjà publiés. Ne pas ajouter de diplôme, de numéro d’ordre, d’horaire, de code postal, de note, ni de profil social absent. Les trois avis restent affichés et ne deviennent ni `Review` ni note moyenne. Les photos Pexels ne sont pas décrites comme des patients du cabinet ni comme le visage du Dr Chiche.
- Ne pas ajouter de date visible, de `dateModified` ni de `lastmod` : le dépôt n’a pas de date de contenu. Ne pas utiliser la date du jour.
- Nommer GPTBot, Google-Extended, PerplexityBot et ClaudeBot dans `robots.txt` avec `Allow`, sans retirer l’autorisation générale de `/` ni bloquer `/fr` ou `/he`.
- `public/llms.txt` et `public/structured-data.json` sont absents du disque au moment de ce plan. Ils ne doivent pas revenir : un fichier dans `public/` masquerait la route du même nom, et les réponses ne seraient jamais servies.

Hors de ce changement : canoniques, hreflang, sitemap, titres, descriptions, balise `keywords`, image Open Graph, polices, pin, schéma `DentalClinic` déjà livré, et le dossier `openspec/changes/production-seo/`. Pas de blog, de CMS, de prise de rendez-vous en ligne, de nouveau domaine, ni d’anglais annoncé comme langue du site.

## Capabilities

### New Capabilities

- `direct-answers`: réponse courte en tête de chaque page publique, titres de section formulés comme la question, implantologie et blanchiment citables séparément.
- `visible-faq`: questions visibles et `FAQPage` identiques, cinq questions d’accueil conservées, questions propres aux pages intérieures.
- `llm-citation-files`: `llms.txt` et miroirs texte qui répètent ces réponses et les URL canoniques, sans fichier statique masquant, sans fausse date, avec les robots nommés autorisés.

### Modified Capabilities

- Aucune. `openspec list --specs` ne renvoie aucune spec publiée. Les exigences déjà livrées par `production-seo` restent dans ce changement non archivé ; ce plan ne les réécrit pas.

## Impact

- `messages/fr.json`, `messages/he.json` : réponses et questions partagées par la page, le JSON-LD, `llms.txt` et les miroirs.
- Pages `app/[locale]/` (accueil, services, pricing, contact, about-business), `components/FaqSection.tsx`, et les titres de section qui portent une question (`LocationSection`, services).
- `app/llms.txt/route.ts` et de nouvelles routes de miroir. `app/robots.ts` pour les `Allow` nommés.
- `components/JsonLd.tsx` seulement pour conserver le lien déjà publié entre le Dr Chiche et le cabinet, sans champ nouveau.
- Vérification que `public/llms.txt` et `public/structured-data.json` restent absents.
- Pas de nouvelle page HTML, donc le sitemap livré par `production-seo` ne gagne pas d’URL. Pas de `lastmod`.
