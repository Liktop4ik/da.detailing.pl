# Project memory

## Product intent & audience

- Car detailing service website for **DA Detailing**, a single local business based in **Zielona Góra, Poland**.
- Audience: vehicle owners in Zielona Góra and surrounding areas (Nowa Sól, Sulechów, Świebodzin).
- Booking is handled externally — phone or Instagram DM — not via an in-app booking flow.
- Focus is **interior detailing only**; the services list contains exactly two offerings (no other categories/packages).

## Brand personality & voice

- Professional, trustworthy auto-detailing brand; clean, direct Polish-first copy.
- No exaggerated social-proof claims (removed stats like "ponad 10000 opinii").

## Visual design & UX direction

- **Tech**: Vite + React (JSX), Tailwind CSS, Lucide React icons. No extra UI/icon packages.
- **Path alias**: `@/` → `src/` (e.g. `@/components/Foo`).
- **i18n**: Three locale dictionaries (pl, en, ua) — all three must stay in sync when keys change. **Polish is the default language for new visitors**; a previously selected language is preserved.
- **Sections**: Hero, Service Areas (Google Map embed), Services, Work Gallery ("NASZE REALIZacje" / subtitle "Zobacz efekty naszej pracy"), Reviews, Customer Support CTA, Footer.
- **Services section**: Only two cards — "Kompleksowy detailing wnętrza (z praniem)" (od 250 zł, with dirt-level price note) and "Odświeżenie wnętrza (na sucho)" (150 zł). Old expandable/package pricing model replaced.
- **Work Gallery**: 3–4 column responsive grid, 6 slots, subtle hover zoom, click lightbox/preview. Gallery now uses **5 user photos stored in `public/gallery/`**: `/gallery/IMG_3288_4.jpeg`, `/gallery/IMG_3303_4.jpeg`, `/gallery/IMG_3514_5.jpeg`, `/gallery/IMG_3525_5.jpeg`, `/gallery/IMG_3558_5.jpeg`. External stock photos and old `/images/` folder fully removed; 6th slot is an empty upload-ready placeholder.
- **Removed sections**: Trust/stats bar, repairs section, county/region selector, service filter tabs, booking button.
- **Footer**: Only Instagram social icon, opening `https://www.instagram.com/da.detailing.zg/?hl=uk` in a new tab.
- **Service Areas**: Google Map embed centered on Zielona Góra with "Również dojeżdżamy w okolice Zielonej Góry."

## Decisions, constraints & rationale

- All pricing site-wide uses **zł (PLN)**; every `$`/USD reference removed (including membership text).
- Booking via on-site button removed; notice directs to phone or Instagram.
- Only the Detailing service category is shown; filter tabs removed entirely.
- Contact info unified across site and all three locales:
  - Phone: `+48 579 254 800`
  - Email: `da.detailing.zg@gmail.com`
  - Location: `Zielona Góra, Polska`
- Translation keys `nav.bookNow` and `cta.callNow` retained even after booking-button removal (still referenced elsewhere).
- Gallery migrated from stock URLs to user's real photos after confirming they exist on disk at `public/gallery/`; no broken references remain.

## Open questions & assumptions

- 6th gallery slot is intentionally empty for a future photo upload; other slots already use real photos.
- Google Map is embedded (assumed iframe); no API key handling discussed.
- English and Ukrainian translations are assumed to mirror Polish content semantically; wording not verified by user.
- No analytics, SEO, or performance requirements specified.
- No CMS or backend; content is hardcoded in components and locale files.