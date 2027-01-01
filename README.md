# German Invoice Generator

A Next.js 16 App Router German invoice (Rechnung) generator, deployed on Vercel. It creates and edits German invoices in a clean light interface, with live net, VAT, and gross totals, a print-ready preview, and a self-contained HTML download that can be printed to PDF.

**Live:** https://german-invoice-generator.vercel.app

![German Invoice Generator](docs/screenshot.png)

## Features

- Fixed light theme with a white family background and high-contrast form controls.
- Language toggle in the header to switch the whole experience between English (`EN`) and German (`DE`). It localizes the editor labels, section headings, summary, buttons, invoice preview, and downloaded HTML document, and remembers the selected language across reloads and visits.
- Editable sender, client, invoice metadata, tax ID, payment terms, bank details, and line items.
- Live 19% standard, 7% reduced, and 0% Kleinunternehmer VAT options. Selecting 0% adds the § 19 UStG notice to the preview and download.
- Euro formatting in German notation. The invoice preview and downloaded HTML display dates as `DD.MM.YYYY` in both languages, while the native date inputs follow the browser locale.
- Print button and responsive mobile download bar. The downloaded HTML file is self-contained, escapes user-entered text, and opens in any browser for printing or saving as PDF.
- Invoice data stays in browser memory for the current page session and is never uploaded. The selected language is the only stored preference.

## Tech stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Vercel deployment; no database or environment variables required

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js (by default [http://localhost:3000](http://localhost:3000)). The devcontainer runs `npm install` and starts the development server on port 3000 automatically.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploy to Vercel

Import this repository into Vercel and deploy. Vercel detects Next.js automatically; no environment variables or database are required.

## Project structure

- `app/layout.tsx` — metadata, viewport theme color, and root layout with the saved document language.
- `app/globals.css` — design tokens, light theme, responsive layout, print styles, and language toggle styling.
- `app/page.tsx` — reads the saved language cookie and renders the invoice generator.
- `components/invoice-generator.tsx` — invoice form, VAT totals, live preview, translations, and HTML export.
- `lib/language.ts` — shared language type, cookie name, and cookie parsing helper.

