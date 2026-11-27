# Ausco Ventures International

Company website and product enquiry catalogue for motorcycle and tricycle tyres, hand tools and workshop supplies in Lagos and Nnewi, Nigeria.

## Development

Requires Node.js 22.12 or later and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. File polling is enabled for reliable live updates on Windows and WSL.

## Production

```bash
npm run build
npm run preview
```

The build checks TypeScript and creates `dist/`. Static hosts must route application URLs such as `/products` and `/contact` to `index.html`. Hosting configurations are included for Sites, Vercel and hosts that support `_redirects`.

## Content

- `src/data.ts`: product catalogue, descriptions, contact details and branch addresses.
- `src/App.tsx`: pages, navigation, search and enquiry workflow.
- `src/styles.css`: responsive layout, typography and brand styling.
- `public/images/`: optimised logos, product photographs and campaign assets.
- `attachments/`: original product photographs, retained unchanged.
- `design/asset-manifest.json`: original-to-optimised image mapping.
- `design/image-generation.json`: campaign asset provenance and production records.
- `design/tyre-photo-manifest.json`: new shop photographs, original files and optimised image mapping.

The catalogue contains 42 photographed tool entries and four tyre brand entries. Apollo, Ausco and Giant Moon listings use supplied shop photographs. The Mecho listing retains a clearly labelled illustrative image. Specifications, prices and availability are confirmed by the business during an enquiry.

## Enquiries

Visitors can save products and quantities in their browser, then review and send their list using WhatsApp or their email app. Copy and download options are also available. The website does not submit orders or process payments.

Telephone numbers and email are taken from the supplied business card. Addresses follow the client’s latest details. Confirm that the primary telephone number is connected to the intended WhatsApp account before a public launch.

## Verification

`scripts/verify-site.mjs` checks product search, filters, sorting, enquiry quantities and persistence, downloads, contact links, keyboard dismissal and responsive layouts.

```bash
npx playwright install chromium
node scripts/verify-site.mjs
```

The development server must be running first. Set `QA_URL` to check another local server or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium executable. Screenshots and the verification report are saved in `design/`.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React and React Router.
