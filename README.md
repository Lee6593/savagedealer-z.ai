# Savage Dealer — Japanese TCG Storefront (v2)

A completely rebuilt, design-focused Next.js storefront for selling sealed and
graded Japanese trading cards. Dark "premium vault" aesthetic, gold foil
accents, fully responsive, and Stripe Checkout wired server-side.

## Features

- Animated foil-gradient hero with live shop stats
- Filterable catalogue: search, category, condition, price cap, in-stock, sort
- Product pages with related-items, spec table and Buy-Now via Stripe
- Slide-in cart drawer + full cart page with free-shipping progress
- localStorage-persisted cart with stock-aware quantity steppers
- Server-side price resolution — the client can never set the price Stripe charges
- Checkout API: lazy Stripe init, descriptive errors before keys are configured
- About / FAQ / custom 404 pages, full keyboard + ARIA support
- Static product pages (fast + SEO metadata per product)

## Quick start (local)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing your catalogue

Everything lives in `lib/products.ts` — add items there, drop photos into
`public/products/` and reference them as `/products/<file>.jpg`. Prices are
JPY and charged as JPY. Store-wide settings (name, shipping, email, socials)
are in `lib/config.ts`.

## Deploying to Vercel

1. Push this repo to GitHub (private recommended while building).
2. On vercel.com: **Add New → Project → Import** the repo — Next.js is
   auto-detected. Deploy.
3. Then add env vars and redeploy:
   - `STRIPE_SECRET_KEY` — from https://dashboard.stripe.com/test/apikeys
   - `NEXT_PUBLIC_SITE_URL` — your final URL (e.g. `https://your-site.vercel.app`)
4. Test with Stripe's test card `4242 4242 4242 4242`, any future expiry, any CVC.

Without a Stripe key the whole site works for browsing; checkout returns a
clear "payments not configured yet" message.

## Before going live

- Replace the demo product photos with photography you have rights to use.
- Add real privacy/terms/returns pages for your jurisdiction.
- Stripe Checkout alone doesn't record orders or decrement stock — add
  webhooks for fulfilment before taking live payments.
- Verify your product line is permitted by Stripe in your region.
