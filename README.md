# Hooknchill
🔗 **Live Demo:** https://sausanhooknchill.vercel.app
📦 **Repository:** https://github.com/sausan-sas/sausanHookNChill

Hooknchill is a handmade crochet storefront project. This repository currently contains two separate applications: a WordPress site for local PHP hosting and a small Next.js storefront that can be deployed to Vercel. They do not share product data or authentication.

## Architecture

- `hooknchill-next/` is the Next.js App Router application. It contains the home, collection, and about pages and a small static product list. It does not currently have a database, product administration, customer order storage, cart, checkout, payment, or shipping integration.
- The repository root contains a WordPress installation. The custom theme and operations plugin are under `wp-content/`. WordPress uses its own database and hosting runtime; it is not served by the Next.js development server or Vercel deployment described here.
- `wordpress/` is a second WordPress tree in this repository. It is not referenced by the root WordPress bootstrap or the Next.js app. Keep it until its origin and intended use are confirmed; do not treat it as the active theme location.
- `BLUEPRINT.md` describes the intended store scope. A blueprint item is not necessarily implemented; see the status below and the theme documentation.

## Technology

- Next.js 16, React 19, and Tailwind CSS 4 in `hooknchill-next/`.
- WordPress 6.4+ and PHP 8.0+ for the custom theme and plugin. WooCommerce is required for the live product catalog, cart, and checkout templates.
- The WordPress operations plugin creates custom database tables but does not yet provide CRUD screens or connect them to the dashboard.

## Current Feature Status

The Next.js app has a home page, a collection page with four static product entries, an about page, and optional WhatsApp inquiry links. Product prices and inventory are not configured. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to a verified public business number to enable the links; without it, the app does not show a fabricated contact destination.

The WordPress theme includes public page templates, a custom-order form that emails the site administrator, and WooCommerce-aware catalog templates. The custom-order form requires working outbound email/SMTP. WooCommerce, payment, shipping, order notifications, and store policies must be configured and tested before accepting payments. The custom management pages use browser `localStorage` and sample data; they are prototypes, not a production source of inventory or transactions.

## Run the Next.js App

Requirements: Node.js 20.9 or newer and npm.

```bash
cd hooknchill-next
npm install
npm run dev
```

Open `http://localhost:3000`. To check the app, run `npm run lint` and `npm run build` from `hooknchill-next/`. Use `npm run start` to serve a completed production build locally.

## Deploy Next.js to Vercel

Import this repository into Vercel and set **Root Directory** to `hooknchill-next`. Leave the framework preset as Next.js and use the standard `npm run build` build command and default output settings. No application environment variables are currently defined. Deploying the WordPress installation requires a separate PHP-compatible host and database; this repository's Next.js deployment does not deploy WordPress.

## Run WordPress Locally

Use a PHP-compatible local environment and configure the root WordPress installation with a local `wp-config.php` and database. Keep credentials and salts out of Git. The root `.htaccess` currently assumes the site is installed at `/hooknchill/`; adjust the local web-server/site path if needed. The repository's SQLite setup and WooCommerce compatibility must be verified in the target environment before checkout is enabled.

For theme setup, page slugs, contact settings, WooCommerce requirements, and prototype limitations, see [the Hooknchill theme README](wp-content/themes/hooknchill/README.md). For project scope and launch criteria, see [BLUEPRINT.md](BLUEPRINT.md).

## Repository Layout

```text
.
|-- hooknchill-next/                 # Independently deployable Next.js app
|   |-- app/                         # Routes, shared UI, and static product data
|   |-- public/images/               # Storefront product photos
|   |-- package.json                 # App dependencies and scripts
|   `-- README.md                    # Next.js setup and Vercel deployment
|-- wp-content/
|   |-- themes/hooknchill/            # Custom WordPress storefront and admin prototypes
|   `-- plugins/hooknchill-operations/ # Operations database schema plugin
|-- wordpress/                       # Separate WordPress tree; purpose to be confirmed
|-- BLUEPRINT.md                     # Product scope and requirements
`-- README.md                        # Repository architecture and setup
```