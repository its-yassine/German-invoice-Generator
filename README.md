# German Invoice Generator

A Vercel-ready Next.js 16 App Router recreation of the original Streamlit invoice generator. It creates and edits German invoices in a clean light interface, with live net, VAT, and gross totals, a print-ready preview, and a self-contained HTML download that can be printed to PDF.

## Features

- Fixed light theme with a white family background and high-contrast form controls.
- Language toggle in the header to switch the whole experience between English (`EN`) and German (`DE`). It localizes the editor labels, section headings, summary, buttons, invoice preview, and downloaded HTML document.
- Editable sender, client, invoice metadata, tax ID, payment terms, bank details, and line items.
- Live 19% standard, 7% reduced, and 0% Kleinunternehmer VAT options. Selecting 0% adds the § 19 UStG notice to the preview and download.
- Euro formatting in German notation. The invoice preview and downloaded HTML display dates as `DD.MM.YYYY` in both languages, while the native date inputs follow the browser locale.
- Print button and responsive mobile download bar. The downloaded HTML file is self-contained, escapes user-entered text, and opens in any browser for printing or saving as PDF.
- No persistence or backend: invoice data stays in browser memory for the current page session and is never uploaded.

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

## Deploy

Import this repository into Vercel. It is a standard Next.js App Router app with no environment variables, database, or server-side services. Vercel detects the project automatically; the build command is `npm run build` and the default port is not required in production.

## Project structure

- `app/layout.tsx` — metadata, viewport theme color, and root layout.
- `app/globals.css` — design tokens, light theme, responsive layout, print styles, and language toggle styling.
- `app/page.tsx` — renders the invoice generator.
- `components/invoice-generator.tsx` — invoice form, VAT totals, live preview, translations, and HTML export.

## Notes

- The language toggle is intentionally in-memory only; it resets to English on a full page reload.
- Native date input display depends on the browser locale; generated invoices and PDFs always use German date notation.
- Invoice preview and downloaded document labels follow the selected language. German legal wording such as `Kleinunternehmer (§ 19 UStG)` is retained where relevant.
- Downloaded HTML table columns match the on-page preview: description, quantity, unit price, and amount.
