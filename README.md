# Ashritha Supermarket

A responsive, editorial brand website for Ashritha Supermarket, part of Ashritha Group. This project follows the supplied brand-elevating blueprint and is intentionally informational: it is not an e-commerce or shopping-list application.

## Technology
- Next.js 14 App Router
- React + strict TypeScript
- Tailwind CSS and custom CSS design tokens
- Lucide icons
- Vitest unit tests
- Playwright browser smoke tests
- Static export to `out/`

## Routes
- `/` — Home
- `/departments/` — Six core grocery departments
- `/experience/` — In-store experience and editorial brand stories
- `/stores/` — Searchable sample store directory
- `/about/` — Brand and Ashritha Group identity
- `/contact/` — Informational customer assistance
- `/privacy/` — Draft static-site privacy notice

## Requirements
Node.js 18.17+ and npm.

## Install and run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Test
```bash
npm test
npm run test:e2e
```
For Playwright on a new machine, install its browser once:
```bash
npx playwright install
```

## Production build
```bash
npm run build
```
The static website is exported to `out/`. To preview the export locally:
```bash
npm run preview
```

## Content and publication notes
- The two store entries are fictional sample data and are explicitly labelled as such.
- No real addresses, phone numbers, hours, directions or contact channels are invented.
- Department and editorial photography uses remote Unsplash image URLs; replace with approved, licensed client assets before publication.
- The privacy page is draft project copy and must be reviewed by the client before publication.
- The wordmark is a temporary typographic treatment; replace it with the approved Ashritha logo and brand assets when supplied.
- Google Fonts and Unsplash images require an internet connection to load. Local brand fonts and approved local image assets can be added for a fully self-contained release.

## Scope guardrails
No product catalogue, SKUs, prices, promotions engine, cart, shopping list, accounts, checkout, payments, order fulfilment, backend APIs, database, admin dashboard, contact form, tracking or analytics are included.
