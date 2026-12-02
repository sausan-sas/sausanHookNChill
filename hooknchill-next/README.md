# Hooknchill Next.js Storefront

This is the Next.js frontend in the Hooknchill repository. It is a standalone application and does not connect to the separate WordPress installation in the repository root.

## Technology

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- JavaScript

## Current Features and Limits

- Home page, collection page, and about page.
- Four static product entries and local product images in `public/images/`.
- WhatsApp inquiry links use the optional `NEXT_PUBLIC_WHATSAPP_NUMBER` environment variable. If it is unset or invalid, the app does not expose a fabricated order link.
- Product prices and stock are not managed from an admin interface or database. There is no product detail page, cart, checkout, payment, shipping calculation, or order history in this app yet.

The WordPress theme has separate templates and prototype management pages. Those are not automatically available in this Next.js app. See the repository-root README for the distinction and WordPress setup notes.

## Requirements

- Node.js 20.9 or newer
- npm

## Install and Run

From this directory:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Available scripts:

```bash
npm run lint
npm run build
npm run start
```

Run `npm run start` after a successful production build.

## Deploy to Vercel

When importing the repository in Vercel, set **Root Directory** to `hooknchill-next`. Use the Next.js framework preset, `npm run build` as the build command, and the default output settings. Add `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel Project Settings to enable WhatsApp inquiry links. This is a public business contact number, not a secret. This deploys only this Next.js app; WordPress/PHP requires separate PHP hosting and a database.

## Structure

```text
app/
|-- components/       # Shared header, footer, and product grid
|-- koleksi/          # Collection route
|-- tentang-kami/     # About route
|-- page.js           # Home route
|-- product-storage.js # Static product data
|-- storefront.js     # WhatsApp order URL helper
|-- layout.js         # Root layout and metadata
`-- globals.css       # Global styles and responsive rules
public/images/        # Product photographs
package.json          # Dependencies and npm scripts
next.config.mjs       # Next.js configuration
```
