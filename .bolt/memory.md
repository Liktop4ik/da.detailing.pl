# Project memory

## Product intent & audience

- Car detailing service website for **DA Detailing**, a single local business based in **Zielona Góra, Poland**.
- Originally adapted from a US-based detailing marketplace template; now localized to a Polish single-location operation.
- Audience: vehicle owners in Zielona Góra and surrounding areas (Nowa Sól, Sulechów, Świebodzin).
- Booking is handled externally — phone or Instagram DM — not via an in-app booking flow.

## Brand personality & voice

- Professional, trustworthy auto-detailing brand.
- On-site copy is **Polish-first**; English and Ukrainian locale translations are maintained in parallel.
- Clean, direct messaging; no exaggerated social-proof claims (removed stats like "ponad 10000 opinii" and "ponad 150 profesjonalistów").

## Visual design & UX direction

- **Tech**: Vite + React (JSX), Tailwind CSS, Lucide React icons. No extra UI/icon packages.
- **Path alias**: `@/` → `src/` (e.g. `@/components/Foo`).
- **i18n**: Three locale dictionaries (pl, en, ua) — all three must stay in sync when keys change.
- **Sections currently present**: Hero, Service Areas (Google Map embed), Services (Detailing only), Reviews, Customer Support CTA, Footer.
- **Removed sections**: Trust/stats bar, "WIĘCEJ NIŻ MYCIE" repairs section, county/region selector, service category filter tabs (Wszystkie / Mycie / Ochrona), "Rezerwuj" booking button.
- **Footer**: Only Instagram social icon retained; links to `https://www.instagram.com/da.detailing.zg/?hl=uk` in new tab.
- **Service Areas**: Interactive Google Map centered on Zielona Góra with "Również dojeżdżamy w okolice Zielonej Góry." below.

## Decisions, constraints & rationale

- Booking via on-site button removed; replaced with notice directing to phone or Instagram — business operates without an online booking system.
- Only the **Detailing** service category is shown; filter tabs removed entirely.
- Review location labels localized to Zielona Góra area towns instead of US cities.
- All contact info unified across site and all three locales:
  - Phone: `+48 579 254 800`
  - Email: `da.detailing.zg@gmail.com`
  - Location: `Zielona Góra, Polska`
- Translation keys `nav.bookNow` and `cta.callNow` were retained/added even after booking-button removal (still referenced elsewhere).

## Open questions & assumptions

- Google Map is embedded (assumed iframe); no API key handling discussed yet.
- English and Ukrainian translations are assumed to mirror Polish content semantically; exact wording quality not verified by user.
- No analytics, SEO, or performance requirements specified.
- No CMS or backend; content is hardcoded in components and locale files.