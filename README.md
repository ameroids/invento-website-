# INVENTO Coats website
React + Vite + TypeScript. Catalogue, cart (localStorage) and WhatsApp enquiry. No payment gateway.
1. Extract the ZIP, open a terminal in the folder.
2. `npm install`   3. `npm run dev`   4. `npm run build` (output in `dist/`)
5. Vercel: push to GitHub, import the repo in Vercel (framework Vite). SPA routing: add `vercel.json` (included).
## Editing
- Products, names, descriptions, images, variants, pack sizes, prices: `src/data/products.ts`. Optional fields can be left out; the UI hides them.
- Images: put files in `public/images/` and set `image: '/images/file.jpg'`. Pack sizes: `packSizes: ['1 L']`. Price: `price: 123` (shown only when set).
- WhatsApp number, address, email: `src/data/categories.ts` (`SITE`). Number format: country code, no plus (917723868522).
- Company history, industries copy: `src/pages/Info.tsx`. Social links: `src/components/Layout.tsx`.
