# Creek Retreat — `v2` Redesign Design Spec

**Date:** 2026-05-08
**Author:** Brainstorming session with Claude (Opus 4.7)
**Status:** Design approved — ready for implementation plan

---

## Goal

Redesign the Chigoe Creek Retreat website with a luxury vacation rental aesthetic informed by research of OneFineStay, Plum Guide, Elite Havens, and The Thinking Traveller. Ship it as a parallel `app/v2/` route tree that lives alongside the current site, so guests and Lora can compare without disrupting the live experience.

## Non-Goals

- **Do not modify** any existing routes (`/`, `/estate`, `/lake-house`, `/townhomes`, `/about`, `/contact`).
- **Do not** introduce a real booking platform (Stripe, Lodgify, etc.). The `Check Availability` flow remains a request-and-respond inquiry.
- **Do not** migrate `llms.txt`, `sitemap.xml`, `robots.txt`, or structured data away from the current production URLs.

## Scope

Six pages under `app/v2/`:

| Path | Description |
|------|-------------|
| `app/v2/page.tsx` | Home — hero, floating availability form, property grid, why-us 3-up, host editorial, reviews, trust strip |
| `app/v2/estate/page.tsx` | Property detail — The Estate |
| `app/v2/lake-house/page.tsx` | Property detail — Private Lake House |
| `app/v2/townhomes/page.tsx` | Property detail — Townhomes (1BR + 2BR variants) |
| `app/v2/about/page.tsx` | About Lora + the four properties |
| `app/v2/contact/page.tsx` | Contact form (re-uses logic from the existing `contact-client.tsx` — date picker, validation, property pre-fill) |

Plus shared components in `app/v2/_components/`:

- `Topbar.tsx` — centered logo with split nav
- `Footer.tsx` — full footer
- `AvailabilityForm.tsx` — floating availability form (used on home + sticky on property pages)
- `PropertyCard.tsx` — tile component for grids
- `PropertyHero.tsx` — gallery grid
- `BookingCard.tsx` — sticky booking widget
- `WhyUs.tsx` — 3-column with italic numerals
- `ReviewBlock.tsx` — review section (dark green variant + light variant)
- `TrustStrip.tsx` — italic numeral stats
- `SectionLabel.tsx`, `Eyebrow.tsx` — small typographic primitives

Underscore prefix on `_components` keeps the directory out of the route tree (Next.js convention for non-routable folders).

## Direction

- **Visual language:** Country Club — Refined intensity (Direction F, Option 1)
- **Tone:** Quiet luxury. Hunter green is an accent, not the bedrock. Cream/warm-white dominates.
- **Typography:** Playfair Display (serif display) + Inter (sans body). Italic mid-phrase for accent words.
- **Spirit:** Reads like Belmond, OneFineStay, or The Thinking Traveller — not like Airbnb.

## Design tokens

```css
/* color */
--v2-cream: #fdfaf3;          /* primary background */
--v2-cream-warm: #f5f0e8;      /* alternating section background */
--v2-ink: #1a1209;             /* primary text */
--v2-ink-mid: #4a3f32;         /* body text */
--v2-ink-light: #6b6356;       /* muted / labels */
--v2-forest: #1f3a2a;          /* hunter green — primary CTA, dark sections */
--v2-forest-deep: #0f2316;     /* footer */
--v2-forest-mid: #2d5a3d;      /* image gradient mids */
--v2-brass: #c8923a;           /* accent (kept from current site) */
--v2-brass-light: #d4b87a;     /* on-dark accent */
--v2-line: #ebe2d2;            /* hairline borders */

/* type */
--v2-font-display: "Playfair Display", Georgia, serif;
--v2-font-body: "Inter", system-ui, sans-serif;

/* spacing rhythm */
--v2-section-y: 80px;
--v2-section-y-large: 120px;
```

These live in `app/v2/v2.css` (imported only on `v2/*` routes via the `app/v2/layout.tsx`). The existing `globals.css` is untouched.

## Page designs

### Home (`/v2`)

Sections in order:

1. **Topbar** — Two-row. Row 1: phone + "Direct Booking" tagline + saved/currency. Row 2: nav-left (Properties / Augusta Guide / About Lora) | centered brand wordmark | nav-right (Reviews / Contact / Reserve CTA).
2. **Hero** — 600px tall, full-bleed Estate exterior photo with dark gradient overlay. Centered serif headline ("An estate. A lake. Two townhomes *at the South Gate.*"), eyebrow, lede.
3. **Floating Availability Form** — Bridges hero into next section. 5 fields: Property, Check-in, Check-out, Guests, "Check Availability" submit. On submit, navigates to `/v2/contact` with query params (`?property=…&checkin=…&checkout=…&guests=…`).
4. **Properties grid** — 4-up tile grid with image cards, badge for "Flagship"/"Masters", italic numbered captions ("— No. 01"), specs row at bottom.
5. **Why Chigoe Creek** — 3 columns with italic display numerals (1. 2. 3.). Headers: "Direct Booking, Honest Pricing" / "One Host, Four Properties" / "Local Knowledge".
6. **Host editorial** — Centered italic blockquote from Lora + signature.
7. **Reviews** — Dark hunter green section. 3 reviews with brass star ratings.
8. **Trust strip** — 4 italic numeral stats: 12. Years Hosting / 04. Properties / 22. Five-Star Reviews / 0. Platform Fees.
9. **Footer** — Dark hunter green. 4-column: brand+blurb / properties list / visit list / contact info. Legal row at bottom.

### Property detail (`/v2/estate`, `/v2/lake-house`, `/v2/townhomes`)

1. **Topbar + breadcrumb** (Properties / The Estate)
2. **Gallery hero** — 1 large + 4 small grid. "View all 24 photos" overlay button on bottom-right of grid.
3. **Property header** — Two-column layout. Left: meta-row (badge + "Property No. 01" + star rating), large headline ("The *Estate*"), location line with brass icon, 5-up specs strip (Sq Ft / Bedrooms / Bathrooms / Sleeps / Min Nights). Right: sticky booking card with price, dates, guests, "Check Availability" submit, "Or call directly" line.
4. **Section tabs** (sticky on scroll) — Overview / Photos / Amenities / Location / Reviews / Pricing.
5. **Description** — Two-column. Left: prose with embedded pull-quote section break. Right: "Quick Facts" sidebar (Sleeps, min stay, pets, kids, check-in/out times, pool).
6. **Amenities** — 4-column grid (House / Outdoors / Comfort / Practical) with em-dash bullet lists.
7. **Location** — Two-column. Left: "Nearby" list with distances (South Gate, downtown Augusta, airport, lake, Evans groceries). Right: map placeholder (defer real map integration to later — placeholder image for now).
8. **Property-specific reviews** — Dark hunter green, 2-up. Reviews filtered to that property.
9. **Sister properties** — 3-up grid linking to other 3 properties.
10. **Slim footer**.

The townhomes page mirrors v1's structure: one page (`/v2/townhomes`) presenting both units stacked using the same property-detail template per unit (no toggle UI). Each unit gets its own gallery hero, header, booking card, sections. This minimizes UX risk vs. v1.

**Pricing display**: All price strings shown in the booking card and property tiles are hardcoded per-property in the page TSX (e.g. `"$1,200 / night"`, `"From $POA"`). No pricing logic, no calendar-based rate calculation — defer to a future phase.

### Contact (`/v2/contact`)

Re-skin of the existing contact page:

- **Same form logic**: Date picker (`react-day-picker` v9 range mode, side-by-side months), email/phone validation, property pre-fill from `?property=…` query param, submit handler.
- **New shell**: v2 topbar, v2 footer, two-column layout with contact info on left and form on right (same as today's structure but new typography/colors).
- **Reads `?checkin=`, `?checkout=`, `?guests=` query params** from the home availability form and pre-fills the date range and guests fields.
- **Status confirmation screen** restyled to match v2 language.

Logic shared via lifting the validation + state into a hook:

```ts
// app/v2/contact/_useAvailabilityRequest.ts (new)
// app/contact/contact-client.tsx (untouched)
```

Or by extracting both into `lib/availability-request.ts` and importing from both v1 and v2 client components. Implementation plan will pick.

### About (`/v2/about`)

1. Topbar
2. Hero — Lora portrait (placeholder) full-bleed photo with text overlay: "An owner-managed retreat. Since 2014."
3. Letter from Lora — Long-form first-person editorial. Italic preamble, body paragraphs, signature.
4. The Properties — Same 4-up grid as home (linked components).
5. Awards / Press — Trust strip with year-of-establishment numeral, repeat-guest stat, etc.
6. CTA — "Plan your stay" → contact.
7. Footer.

## SEO & AI compatibility

- **`app/v2/layout.tsx`** — Adds `metadata.robots = { index: false, follow: true }` until v2 is ready to be the canonical site. Prevents Google from indexing the duplicate while we iterate.
- **`llms.txt`** — Stays at `/llms.txt`. No changes. When v2 becomes production, we update llms.txt to point at the new URLs and add a redirect from old routes to new.
- **Structured data** — Each property page emits its own `VacationRental` JSON-LD via `<script type="application/ld+json">`. We port the existing JSON-LD verbatim into the v2 property pages.
- **Open Graph tags** — `app/v2/layout.tsx` sets default OG image (Estate hero photo) and per-page metadata via Next's `metadata` API. A real fix for the missing OG tags identified earlier.

## Implementation guardrails

- **No changes** to: `app/page.tsx`, `app/estate/page.tsx`, `app/lake-house/page.tsx`, `app/townhomes/page.tsx`, `app/contact/page.tsx`, `app/contact/contact-client.tsx`, `app/about/page.tsx`, `app/layout.tsx`, `app/globals.css`, `public/llms.txt`.
- **All v2 styling** lives in `app/v2/v2.css` and inline Tailwind utilities. We do not touch `globals.css` color tokens.
- **Shared assets**: `/public/images/` is shared. v2 reads from the same image paths as v1.
- **Shared form logic**: Extract `validateEmail`, `validatePhone`, date-picker setup into a `lib/availability-request.ts` module. Both v1 and v2 import from it.
- **TypeScript clean**: `tsc --noEmit` passes after every page is added. No `any` types, no untyped query params.

## Out of scope / deferred

- **Real map integration** — placeholder for now. (Mapbox/Google Maps, defer.)
- **Pricing logic** — pricing displayed is static placeholder text. Real pricing engine deferred.
- **Real booking** — still inquiry-based. No payment flow.
- **Mobile-specific UI iteration** — design is responsive but mobile screens are not separately mocked. We rely on the same responsive breakpoints established in v1.
- **Image gallery lightbox** — gallery hero is static. "View all photos" CTA is non-functional in this iteration.
- **CMS / content editing** — copy is hardcoded in TSX, same as v1.

## File ownership map (for the implementation plan)

```
app/v2/
├── layout.tsx                     [new] — root layout with v2.css import + Robots meta
├── v2.css                         [new] — design tokens + v2-only styles
├── page.tsx                       [new] — home
├── estate/page.tsx                [new]
├── lake-house/page.tsx            [new]
├── townhomes/page.tsx             [new]
├── about/page.tsx                 [new]
├── contact/page.tsx               [new]
├── contact/contact-client.tsx     [new] — v2 styling, shared logic
└── _components/
    ├── Topbar.tsx                 [new]
    ├── Footer.tsx                 [new]
    ├── AvailabilityForm.tsx       [new]
    ├── PropertyCard.tsx           [new]
    ├── PropertyHero.tsx           [new]
    ├── BookingCard.tsx            [new]
    ├── WhyUs.tsx                  [new]
    ├── ReviewBlock.tsx            [new]
    ├── TrustStrip.tsx             [new]
    ├── SectionLabel.tsx           [new]
    └── Eyebrow.tsx                [new]

lib/
└── availability-request.ts        [new] — shared validation & date utilities

# Untouched (v1 site):
app/page.tsx
app/estate/page.tsx
app/lake-house/page.tsx
app/townhomes/page.tsx
app/about/page.tsx
app/contact/page.tsx
app/contact/contact-client.tsx
app/layout.tsx
app/globals.css
public/llms.txt
public/robots.txt
```

## Acceptance criteria

- All six v2 pages render with no console errors at:
  - `localhost:3003/v2`
  - `localhost:3003/v2/estate`
  - `localhost:3003/v2/lake-house`
  - `localhost:3003/v2/townhomes`
  - `localhost:3003/v2/about`
  - `localhost:3003/v2/contact`
- `tsc --noEmit` passes with zero errors.
- v1 pages still render identically (visual diff against pre-redesign baseline shows zero changes).
- Contact form on v2 has feature parity with v1: date range picker, email + phone validation, property pre-fill from query string, success state.
- Home availability form's `Check Availability` button passes its values to v2 contact page via query params, which pre-fill correctly.
- Each property page has its `VacationRental` JSON-LD intact.
- v2 routes return `noindex` until manually flipped (preserves v1 SEO).

## Next step

Implementation plan via the `superpowers:writing-plans` skill, scoped to this design doc.
