# Mobile UX Fix Pass — Chigoe Creek Retreat

Audit and fix pass completed 2026-05-06. All issues verified against 375px viewport mental walkthrough.

---

## globals.css

- **iOS zoom fix**: `.form-field` font-size bumped from `0.9375rem` (15px) to `1rem` (16px). iOS Safari auto-zooms any input with font-size below 16px on focus — this was affecting Name, Email, Phone, Guests, Property select, Dates, and Notes fields on the contact form.

---

## Header.tsx

- **Brand name visibility**: Removed `hidden sm:block` wrapper that hid "Chigoe Creek Retreat" text below 640px. Brand name now always visible (slightly smaller at `text-sm`); tagline stays `hidden sm:block`.
- **Hamburger touch target**: Changed `p-2` to `min-w-[44px] min-h-[44px] flex items-center justify-center` — meets 44×44px minimum.
- **Mobile nav items**: Changed `py-2.5` to `min-h-[44px] flex items-center` — all nav links and phone link now meet 44px touch target.
- **Transparent hero + open menu**: When `isMobileOpen` is true, `nav-glass` is forced regardless of scroll position — prevents nav links from floating over transparent hero gradient.
- **"Check Availability" mobile CTA**: Added `w-full` so it stretches full width in the mobile menu.
- **Horizontal padding**: Added `px-4` as mobile base (was only `px-6`) to give a touch more breathing room on narrow screens.
- **`aria-expanded`**: Added to hamburger button for accessibility.

---

## Footer.tsx

- **Grid gap**: `gap-12` → `gap-8 md:gap-12` — reduces vertical spacing between footer columns on mobile.
- **Phone and email links**: Added `min-h-[44px]` to meet touch target minimum.

---

## app/page.tsx (Home)

- **Hero heading scale**: `text-5xl md:text-6xl lg:text-7xl` → `text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl` (40px baseline on 375px instead of 48px — prevents overflow on narrow screens).
- **Hero quick-stats**: Changed `grid-cols-3` to `grid-cols-2 sm:grid-cols-3` — "20+ Years Hosting" no longer wraps awkwardly at 375px.
- **Hero CTA buttons**: Added `w-full sm:w-auto justify-center` — both buttons stretch full width on mobile and sit side-by-side from sm.
- **Property card CTA button**: Added `w-full` — "View Property" button is now full-width inside each card on mobile.
- **Section padding**: All `py-24` → `py-16 md:py-24`, `py-20` → `py-16 md:py-20`, `py-16` → `py-12 md:py-16` — reduces excessive vertical whitespace on mobile.
- **FAQ `<details>`**: Moved padding out of the `<details>` wrapper and into `<summary>` and answer `<p>` — added `min-h-[56px]` to summary for a generous touch target. `p-6 cursor-pointer` on the wrapper was causing the expand hitzone to be unreliable.
- **Decorative hero blobs**: Sized down at mobile breakpoint (`w-[400px] sm:w-[600px]`) to prevent contributing to horizontal scroll.
- **All CTA sections**: Full-width buttons on mobile via `w-full sm:w-auto justify-center`.

---

## app/estate/page.tsx

- **Hero heading**: `text-5xl md:text-6xl` → `text-4xl sm:text-5xl md:text-6xl` (36px baseline on 375px).
- **Hero height**: `h-[70vh] min-h-[520px]` → `h-[60vh] sm:h-[70vh] min-h-[440px] sm:min-h-[520px]` — gives more room for content on short mobile viewports.
- **Hero bottom padding**: `pb-16` → `pb-10 sm:pb-16` — prevents text hitting the wave cutoff on mobile.
- **Stats bar**: Label text shortened (`Square Feet` → `Sq Ft`, `Wooded Acres` → `Acres`) to prevent truncation in 3-column grid on 375px. Grid stays `grid-cols-3 sm:grid-cols-3 md:grid-cols-6`.
- **Section padding**: All reduced by one step at mobile (`py-20` → `py-14 md:py-20`).
- **Location grid**: Added `grid-cols-2` fallback — was `sm:grid-cols-3` which meant 1 column on 375px.
- **CTA buttons**: `w-full sm:w-auto justify-center`.

---

## app/lake-house/page.tsx

- **Hero heading**: `text-5xl md:text-6xl` → `text-4xl sm:text-5xl md:text-6xl`.
- **Hero height and padding**: Same treatment as estate.
- **Stats bar**: Label text shortened (`Square Feet` → `Sq Ft`, `Wooded Acres` → `Acres`).
- **Features grid**: `md:grid-cols-2 lg:grid-cols-3` → `sm:grid-cols-2 lg:grid-cols-3` — 2-column layout kicks in sooner.
- **Section padding**: Reduced at mobile.
- **CTA buttons**: `w-full sm:w-auto justify-center`.

---

## app/townhomes/page.tsx

- **Hero heading**: `text-5xl md:text-6xl` → `text-4xl sm:text-5xl md:text-6xl`.
- **Hero height**: `h-[65vh] min-h-[480px]` → `h-[60vh] sm:h-[65vh] min-h-[420px] sm:min-h-[480px]`.
- **Townhome card spec grid**: Gap reduced to `gap-2` (from `gap-3`) and min-stay label shortened to "3–5 nights min" to prevent wrap in 3-col grid at 375px.
- **Card CTA**: Confirmed `w-full justify-center` on "Inquire About This Unit".
- **Section padding**: Reduced at mobile.
- **CTA buttons**: `w-full sm:w-auto justify-center`.

---

## app/about/page.tsx

- **Hero padding**: `py-32 pt-44` → `py-20 pt-32 sm:py-32 sm:pt-44` — prevents hero being excessively tall on mobile.
- **Hero heading**: `text-5xl md:text-6xl` → `text-4xl sm:text-5xl md:text-6xl`.
- **CIC badge absolute position**: Changed `-right-6` to `right-2 sm:-right-6` and `-bottom-6` to `-bottom-4 sm:-bottom-6` — the badge now stays within the column bounds on narrow screens instead of potentially causing horizontal overflow.
- **Decorative blob**: Sized down at mobile + added `overflow-hidden` container to prevent scroll.
- **Section padding**: Reduced at mobile.
- **`mt-6 lg:mt-0`** added to content column so there's breathing room between the photo and text when stacked vertically.
- **CTA buttons**: `w-full sm:w-auto justify-center`.

---

## app/contact/contact-client.tsx

- **Hero padding**: `py-32 pt-44` → `py-20 pt-32 sm:py-32 sm:pt-44`.
- **Hero heading**: `text-5xl` → `text-4xl sm:text-5xl`.
- **Form font-size**: Handled by `globals.css` change — all `.form-field` inputs/selects/textareas now 16px.
- **`autoComplete` attributes**: Added `autoComplete="name"`, `autoComplete="email"`, `autoComplete="tel"` to relevant inputs — improves mobile autofill UX.
- **`inputMode="numeric"`**: Added to guests number input — surfaces numeric keyboard on iOS without triggering plus/minus spinners.
- **Submit button**: Already `w-full` — confirmed and added `justify-center`.
- **Contact link touch targets**: `min-h-[44px]` on phone and email anchor elements.
- **Form card padding**: `p-8` → `p-6 sm:p-8` — prevents content pressing against edges on narrow screens.
- **Section padding**: `py-20` → `py-14 md:py-20`.

---

## Summary of coverage against audit dimensions

| Dimension | Status |
|---|---|
| Touch targets (44×44px min) | Fixed — hamburger, nav items, footer links, contact sidebar links |
| Typography (16px min body, heading scale) | Fixed — form fields 16px, hero headings scale from 36px+ |
| Navigation | Fixed — brand name always visible, menu bg on transparent hero, larger targets |
| Forms | Fixed — correct type attrs, autoComplete, inputMode, 16px font, full-width submit |
| Property cards | Fixed — "View Property" full-width, cards stack correctly |
| Hero sections | Fixed — headings scale down, CTAs full-width on mobile |
| Stats bars | Fixed — 3-col fallback on mobile, labels shortened to prevent truncation |
| Review cards | Correct — `md:grid-cols-2` stacks to 1 col on mobile (no change needed) |
| FAQ accordions | Fixed — summary min-h touch target, padding moved inside elements |
| Spacing | Fixed — all section padding reduced at mobile breakpoint |
| Overflow | Fixed — decorative blobs sized down, absolute badge repositioned |
| About photo placeholders | Fixed — CIC badge stays in bounds on 375px |
| Footer | Fixed — gap reduced, link touch targets added |
