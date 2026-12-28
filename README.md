# Portfolio – OGUI AGBO Charafath

Next.js (App Router) + TypeScript, export statique. Node.js 20.9 ou plus.

## Lancer
    npm install
    npm run dev          # http://localhost:3000

## Construire
    npm run build        # génère le dossier out/

## Déployer sur Vercel
1. Créez un dépôt GitHub et poussez ce dossier.
2. Sur vercel.com : Add New > Project, importez le dépôt, puis Deploy.
3. Avec un nom de domaine personnalisé, ajoutez la variable NEXT_PUBLIC_SITE_URL (ex. https://mondomaine.com).

## Modifier
- Textes, projets, liens, LinkedIn : `lib/data.ts`
- CV : remplacez `public/CV_Charafath_OGUI_AGBO.pdf`
- Couleurs : début de `app/globals.css`

## Vraies captures d'écran
1. `npm run captures` (avec Internet) photographie L'Investisseur et SOLIMA.
2. Pour AZO, copiez une capture du téléphone dans `public/captures/azo.png`.
3. Relancez `npm run dev` : les captures remplacent les illustrations.
