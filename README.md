# German Invoice Generator

A Vercel-ready Next.js recreation of the original Streamlit invoice generator. Create and edit German invoices with live net, VAT, and gross totals, choose 19%, 7%, or 0% VAT, preview the print layout, and download a self-contained HTML invoice that can be printed to PDF.

## Run locally

Install dependencies with `npm install`, then start the development server with `npm run dev`. Open the displayed local URL in a browser.

## Deploy

Import this repository into Vercel. The project is a standard Next.js App Router app and requires no environment variables, database, or server-side service configuration.

## Notes

Invoice details are held in browser memory for the current page session and are not uploaded or persisted. Downloaded HTML escapes user-entered text and can be opened in a browser and printed. The 0% option displays the Kleinunternehmer notice for § 19 UStG.
