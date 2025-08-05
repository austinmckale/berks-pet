# Berks Pet – Next.js + Supabase Starter

Minimal starter for a dog-walking business:
- Next.js (pages router) + Supabase client
- Booking page placeholder with Setmore/Acuity embed
- Simple auth gate for a /dashboard page
- Stripe serverless API route placeholder for checkout
- Mapbox placeholder

## Quick Start
1) Install Node LTS and Git.
2) `npm install`
3) Copy `.env.example` to `.env.local` and add keys
4) `npm run dev`  (open http://localhost:3000)
5) Push to GitHub and import into Vercel. Add the same env vars there.

## Pages
- `/` Landing with CTA to book
- `/booking` Embed third-party scheduler (Setmore/Acuity)
- `/dashboard` Example protected page (client-side gate only)

## Notes
- Replace the Setmore/Acuity embed snippet in `pages/booking.js`
- Replace Mapbox token in `.env.local` and wire a map as needed
- Replace Stripe logic in `pages/api/checkout.js` with your products/prices
