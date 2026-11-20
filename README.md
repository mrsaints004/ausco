# AUSCO Ventures International

A responsive company website and product enquiry catalogue, built inside this folder using the same core stack as `export` and `verdant-global`: **React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React and React Router**.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Included

- Responsive homepage, searchable catalogue, individual product pages and contact/location page.
- All 42 supplied product photographs, identified and given descriptive WebP filenames, plus entries for the four supplied tyre brands.
- Product category filters, brand search, alphabetical sorting and progressive loading.
- Enquiry list with editable quantities and browser-local persistence.
- User-reviewed WhatsApp and email enquiries; copy and download options. No backend or payment service is needed for this enquiry workflow.
- All three supplied business locations, telephone and email links, and Google Maps direction searches.
- Keyboard-accessible native dialogs, reduced-motion support, image descriptions and responsive layouts.
- Business metadata, social sharing metadata, favicon and structured business information.

## Content and assets

Edit products, contact details and locations in `src/data.ts`. The supplied business card is the source for the telephone numbers and email. The latest addresses from the client brief take precedence over the older card address.

Original images and logos are preserved. `public/images/products/` contains descriptively renamed WebP copies of every supplied product photograph. Screenshot interfaces are cropped out in the catalogue presentation using CSS. `design/asset-manifest.json` maps each original photo to its renamed asset.

The main tyre-and-tool campaign image is an AI-created illustration, not a photograph of a specific stocked tyre. Tyre product entries label the image as illustrative and ask buyers to confirm fit and availability. Four featured tool photographs were cleaned with the built-in image generation tool; customers are asked to confirm exact set contents and specifications. The five final campaign/studio assets are in `public/images/`. Exact prompts and output paths are recorded in `design/image-generation.json`.

Prices, stock levels, delivery terms, trading history and testimonials have not been invented. The enquiry flow asks the business to confirm pricing, product details and availability. WhatsApp links use the primary number printed on the supplied business card; account availability should be confirmed by the business.

## Verification and deployment

`npm run build` checks TypeScript and creates the deployable `dist/` folder. `scripts/verify-site.mjs` exercises catalogue filters, search, ordering, enquiry quantities, saved lists, download/email preparation, mobile navigation and responsive widths. Its latest results and desktop/mobile screenshots are in `design/`.

The verification script accepts `QA_URL` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` environment variables. Install a compatible Playwright Chromium browser when running checks on another computer.

Static hosting needs an SPA fallback to `index.html` for `/products`, `/products/:id` and `/contact`. Netlify/Cloudflare-style `_redirects` and a Vercel configuration are included. The Sites project identity is retained in `.openai/hosting.json`. Contact details are public business content; enquiry details remain in the visitor’s browser until they choose to send through WhatsApp or their email app.
