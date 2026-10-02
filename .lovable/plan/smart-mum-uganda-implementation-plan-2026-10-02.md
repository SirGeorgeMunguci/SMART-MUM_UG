# SMART MUM Uganda — Implementation Plan

## Goal
Build the complete mobile-first SMART MUM platform from the uploaded brief, adapted to this project's supported TanStack Start stack while preserving the requested pages, visual language, Uganda localization, and core interactions.

## Delivery phases

1. **Foundation and shared experience**
   - Establish the plum/lilac/blush/baby-blue design system, typography, responsive navigation, mobile menu, footer, reusable cards, form controls, notices, loading states, and error states.
   - Add page-specific metadata, sitemap/robots support, accessible focus states, responsive layouts, and the global health/emergency/privacy notices.
   - Add a central Uganda-focused content and Pexels query configuration.

2. **Image service**
   - Add a secure server endpoint and helper for Pexels image search, 24-hour caching, duplicate avoidance, fallbacks, alt text, lazy loading, and photographer attribution.
   - Store the Pexels credential securely once provided; never expose it in the browser.

3. **Core editorial pages and tools**
   - Build Getting Pregnant, Pregnancy, Baby Names, Baby Center, Health, Family, About, and Contact as separate routes.
   - Implement calculators, name search/saving/swiping, audio lullabies, temperature/growth trackers, vaccination tracker, forum interactions, testimonials, article sections, and all specified topic cards.

4. **Finance and commerce**
   - Build Daddy's Wallet packages, working savings calculator/chart, and clearly labeled simulated dashboard.
   - Build Baby Products, product detail, cart, wishlist, checkout presentation, tracking, seller overview, add-product form, and product list.
   - Keep money movement and mobile-money/card submission simulated until licensed payment providers are connected.

5. **Care access and transport**
   - Build Hospital Mapping with location consent, distance calculations, filters, facility details, emergency actions, and an interactive OpenStreetMap/Leaflet map.
   - Build Logistics & Patient Transport with booking, fleet status, simulated live tracking, medicine delivery option, and consultation booking.

6. **Trackers and toolkit**
   - Build the 3-phase BabyTrack experience with the requested equal trimester model plus a standard 40-week medical-timeline toggle, saved plans, reminders, progress, and printable/downloadable plan.
   - Build every Parent Toolkit activity: birth plan, registry, baby costs, feeding guide, growth chart, height predictor, and word games.

7. **Accounts and persistent data**
   - Enable Lovable Cloud for email/password login, profiles, saved items, cart, messages, forum data, trackers, seller products, and bookings.
   - Create user profiles with due date, children, and location fields; protect each user's private records.
   - Add password recovery and account states.

8. **Verification and polish**
   - Seed all demo content in migrations, verify each route at phone and desktop sizes, test key calculations/forms/filters, eliminate console and build errors, and finish setup documentation.

## Technical notes
- Use TanStack Start, React 19, TypeScript, Tailwind CSS v4, shadcn-compatible controls, Lucide icons, Recharts, and dynamically loaded Leaflet. This replaces the brief's Next.js/Prisma requirement because TanStack Start is the project's fixed runtime.
- Use Lovable Cloud rather than SQLite so accounts and data work reliably in preview and production.
- Prices remain UGX-first with a USD toggle; distances use kilometres; default locality is Mukono/Kampala and phone formatting uses +256.
- Health content remains informational and avoids diagnosis; emergency surfaces show 999 / 112.

## Acceptance checks
- Every named page is reachable from navigation and has unique metadata.
- No placeholder copy or broken images remain.
- All requested tools have meaningful working behavior rather than static mockups.
- Layouts remain usable from 360px mobile through desktop, with keyboard and screen-reader support.
- Private data is user-scoped, sensitive keys remain server-side, and demo financial actions are visibly labeled.
