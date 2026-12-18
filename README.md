# Shivora

React + Vite storefront with Tailwind CSS 4 configured through `@tailwindcss/vite`.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Current demo features

- Local browser registration and login
- Dashboard, product collection, cart, orders and profile
- Add to cart, quantity controls, remove item, buy now and demo checkout
- Search, category dropdown and price dropdown
- Collapsible sidebar and light/dark theme
- Cart, orders, theme and demo account data persisted in localStorage

Products are currently loaded from DummyJSON. Demo passwords are stored in localStorage as requested; do not use this authentication for real customers. Replace it with a secure backend before production.

## Recent Shivora updates
- Product cards open a dedicated `/product/:id` details view.
- The collapsed sidebar shows hover labels for navigation, theme, logout, and Shivora branding.
- Buy Now and Cart checkout open a checkout page with demo UPI/card and cash-on-delivery choices.
- Orders display payment/status information and can be cancelled from Order History.
- Profile order and cart counts link directly to their respective pages.

**Payment note:** UPI/card checkout in this project is a front-end demo only and does not charge money. Real payments require a payment provider integration (for example Razorpay or Stripe), a secure backend, server-side payment verification, and appropriate business configuration. The project currently uses DummyJSON for product data and browser localStorage for cart/order demo data.
