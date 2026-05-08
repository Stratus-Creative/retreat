# Creek Retreat v2 Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Country Club Refined redesign of the Chigoe Creek Retreat website at `/v2/*` routes, alongside the untouched v1 site, with feature parity on the contact form and zero regressions to v1.

**Architecture:** New parallel route tree under `app/v2/` with its own layout, shared `_components/` directory, design-token CSS file, and a shared `lib/availability-request.ts` extracted from the existing contact form logic. The v1 routes remain bit-identical. The v2 routes are marked `noindex` until promoted.

**Tech Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · `react-day-picker` v9 · next/image. No new dependencies needed.

**Quality gates:** `tsc --noEmit` after every page-level task. Manual browser verification at `localhost:3003/v2/*` after the dev server reloads.

---

## File Structure

```
lib/
  availability-request.ts                    [NEW — shared validation/utilities]

app/v2/
  layout.tsx                                  [NEW — root layout, robots: noindex]
  v2.css                                      [NEW — design tokens, scoped styles]
  page.tsx                                    [NEW — home]
  estate/page.tsx                             [NEW — Estate detail]
  lake-house/page.tsx                         [NEW — Lake House detail]
  townhomes/page.tsx                          [NEW — Townhomes detail]
  about/page.tsx                              [NEW — About Lora]
  contact/page.tsx                            [NEW — wraps contact-client]
  contact/contact-client.tsx                  [NEW — v2 styling, shared logic]
  _components/
    Topbar.tsx                                [NEW]
    Footer.tsx                                [NEW]
    AvailabilityForm.tsx                      [NEW]
    PropertyCard.tsx                          [NEW]
    PropertyHero.tsx                          [NEW — gallery grid]
    BookingCard.tsx                           [NEW]
    WhyUs.tsx                                 [NEW]
    ReviewBlock.tsx                           [NEW]
    TrustStrip.tsx                            [NEW]
    SectionLabel.tsx                          [NEW — "— Eyebrow" small text]
    Eyebrow.tsx                               [NEW — alias / variants]
```

UNTOUCHED: `app/page.tsx`, `app/{estate,lake-house,townhomes,about,contact}/**`, `app/layout.tsx`, `app/globals.css`, `public/llms.txt`, `public/robots.ts`.

---

## Task 1: Create the v2 layout, CSS tokens, and verify the route tree

**Files:**
- Create: `app/v2/layout.tsx`
- Create: `app/v2/v2.css`
- Create: `app/v2/page.tsx` (placeholder; replaced in Task 13)

- [ ] **Step 1: Create `app/v2/v2.css` with design tokens**

```css
/* Design tokens for the v2 redesign — scoped to the .v2-root element so they
   never leak into the v1 site, which is mounted at sibling routes. */

.v2-root {
  --v2-cream: #fdfaf3;
  --v2-cream-warm: #f5f0e8;
  --v2-ink: #1a1209;
  --v2-ink-mid: #4a3f32;
  --v2-ink-light: #6b6356;
  --v2-forest: #1f3a2a;
  --v2-forest-deep: #0f2316;
  --v2-forest-mid: #2d5a3d;
  --v2-brass: #c8923a;
  --v2-brass-light: #d4b87a;
  --v2-line: #ebe2d2;

  --v2-font-display: "Playfair Display", Georgia, serif;
  --v2-font-body: "Inter", system-ui, sans-serif;

  background: var(--v2-cream);
  color: var(--v2-ink);
  font-family: var(--v2-font-body);
}

/* Force react-day-picker to use brass on v2 too — same overrides as v1 */
.v2-root .rdp-root {
  --rdp-accent-color: #c8923a;
  --rdp-accent-background-color: #fdf3e3;
}
```

- [ ] **Step 2: Create `app/v2/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import './v2.css';

export const metadata: Metadata = {
  title: 'Chigoe Creek Retreat — v2 (preview)',
  // Block search engines until v2 is promoted to the canonical site
  robots: { index: false, follow: true },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className="v2-root min-h-screen">{children}</div>;
}
```

- [ ] **Step 3: Create placeholder `app/v2/page.tsx`**

```tsx
export default function V2HomePlaceholder() {
  return (
    <main className="p-8">
      <h1 className="text-2xl">v2 placeholder — replaced in Task 13</h1>
    </main>
  );
}
```

- [ ] **Step 4: Verify route tree compiles and renders**

Run: `cd /Users/jamesfarmer/projectsv2/tic/creek-retreat && /Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project tsconfig.json`
Expected: Zero errors.

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2`
Expected: `200`. (Restart `npm run dev -- --port 3003` if the server isn't running.)

- [ ] **Step 5: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/layout.tsx app/v2/v2.css app/v2/page.tsx
git commit -m "feat(v2): scaffold app/v2/ layout with design tokens and noindex meta

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 2: Extract shared availability-request validation into `lib/availability-request.ts`

The existing v1 `app/contact/contact-client.tsx` has inline validation. We extract it so v2 reuses the same logic without duplicating.

**Files:**
- Create: `lib/availability-request.ts`

- [ ] **Step 1: Create `lib/availability-request.ts`**

```ts
// Shared validation + helpers for the contact / availability request flow.
// Used by both v1 (app/contact/contact-client.tsx) and v2 (app/v2/contact/contact-client.tsx).

import type { DateRange } from 'react-day-picker';

export const PROPERTY_MAP: Record<string, string> = {
  'estate':       'The Estate (6,270 sq ft · Sleeps 6)',
  'lake-house':   'Private Lake House (Sleeps 8)',
  'townhome-1br': '1BR Masters Townhome (Sleeps 2)',
  'townhome-2br': '2BR Masters Townhome (Sleeps 4)',
};

export const PROPERTIES = [
  'The Estate (6,270 sq ft · Sleeps 6)',
  'Private Lake House (Sleeps 8)',
  '1BR Masters Townhome (Sleeps 2)',
  '2BR Masters Townhome (Sleeps 4)',
  'Not sure yet — please advise',
] as const;

export function fmtDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function validateEmail(v: string): string {
  if (!v) return 'Email is required';
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address';
}

export function validatePhone(v: string): string {
  if (!v) return ''; // optional field
  const digits = v.replace(/\D/g, '');
  return (digits.length === 10 || (digits.length === 11 && digits[0] === '1'))
    ? ''
    : 'Please enter a valid 10-digit phone number';
}

// A "complete" date range has two distinct dates (at least 1 night)
export type CompleteRange = DateRange & { from: Date; to: Date };
export function isCompleteRange(r: DateRange | undefined): r is CompleteRange {
  return !!(r?.from && r?.to && r.from.getTime() !== r.to.getTime());
}
```

- [ ] **Step 2: Verify it compiles**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add lib/availability-request.ts
git commit -m "feat(lib): extract availability-request validation to shared module

Used by both v1 and v2 contact forms. v1 will be migrated in a follow-up;
this commit is additive only — no behavioral changes.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 3: Build small typographic primitives — `SectionLabel` and `Eyebrow`

Both render the small uppercase tracked label seen throughout v2 (e.g. "— OUR PROPERTIES"). `SectionLabel` is light-on-dark, `Eyebrow` is dark-on-light.

**Files:**
- Create: `app/v2/_components/SectionLabel.tsx`
- Create: `app/v2/_components/Eyebrow.tsx`

- [ ] **Step 1: Create `app/v2/_components/Eyebrow.tsx`**

```tsx
type Props = { children: React.ReactNode; className?: string; tone?: 'light' | 'dark' };

export function Eyebrow({ children, className = '', tone = 'dark' }: Props) {
  const color = tone === 'dark' ? 'var(--v2-ink-light)' : 'var(--v2-brass-light)';
  return (
    <div
      className={`text-[10px] tracking-[0.25em] uppercase font-semibold ${className}`}
      style={{ color }}
    >
      — {children}
    </div>
  );
}
```

- [ ] **Step 2: Create `app/v2/_components/SectionLabel.tsx`**

```tsx
// Alias for now — kept as separate export so future variants can diverge
// without breaking import sites.
export { Eyebrow as SectionLabel } from './Eyebrow';
```

- [ ] **Step 3: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/Eyebrow.tsx app/v2/_components/SectionLabel.tsx
git commit -m "feat(v2): add Eyebrow + SectionLabel typographic primitives

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 4: Build the `Topbar` component

Two-row top bar — meta row + nav row with centered brand wordmark.

**Files:**
- Create: `app/v2/_components/Topbar.tsx`

- [ ] **Step 1: Create `app/v2/_components/Topbar.tsx`**

```tsx
import Link from 'next/link';

export function Topbar() {
  return (
    <header className="border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)' }}>
      {/* Row 1: phone + tagline + saved/currency */}
      <div
        className="flex justify-between items-center px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase"
        style={{ color: 'var(--v2-ink-light)' }}
      >
        <div className="flex gap-6 items-center">
          <a href="tel:7069229958" className="font-semibold" style={{ color: 'var(--v2-ink)' }}>
            706.922.9958
          </a>
          <span className="hidden md:inline">Direct Booking · No Platform Fees</span>
        </div>
        <div className="hidden md:flex gap-4 opacity-70">
          <span>Saved</span>
          <span>USD $</span>
        </div>
      </div>

      {/* Row 2: split nav + centered brand */}
      <div className="grid grid-cols-3 items-center px-8 pt-4 pb-5">
        <nav className="flex gap-7 text-[11px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink)' }}>
          <Link href="/v2" className="hover:underline">Properties</Link>
          <Link href="/v2/about" className="hover:underline">About Lora</Link>
        </nav>

        <Link href="/v2" className="text-center no-underline" style={{ color: 'var(--v2-ink)' }}>
          <div style={{ fontFamily: 'var(--v2-font-display)' }} className="text-[22px] tracking-[0.04em]">
            Chigoe Creek Retreat
          </div>
          <div className="text-[9px] tracking-[0.25em] opacity-60 mt-0.5">Augusta · Est. 2014</div>
        </Link>

        <nav className="flex gap-6 text-[11px] tracking-[0.15em] uppercase justify-end items-center">
          <Link href="/v2/contact" className="hover:underline">Contact</Link>
          <Link
            href="/v2/contact"
            className="px-4 py-2 font-semibold no-underline"
            style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
          >
            Reserve
          </Link>
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/Topbar.tsx
git commit -m "feat(v2): add Topbar with centered brand and split nav

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 5: Build the `Footer` component

Dark forest 4-column footer (brand+blurb / properties / visit / contact) with a slim legal row.

**Files:**
- Create: `app/v2/_components/Footer.tsx`

- [ ] **Step 1: Create `app/v2/_components/Footer.tsx`**

```tsx
import Link from 'next/link';

export function Footer() {
  return (
    <footer style={{ background: 'var(--v2-forest-deep)', color: 'rgba(253,250,243,0.65)' }}>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div style={{ fontFamily: 'var(--v2-font-display)', color: '#fdfaf3' }} className="text-[24px] mb-2">
              Chigoe Creek Retreat
            </div>
            <p className="text-xs leading-relaxed">
              Owner-managed luxury rentals near Augusta National Golf Club. Steps from the South Gate, twenty minutes from downtown Augusta.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Properties
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><Link href="/v2/estate" style={{ color: 'inherit' }}>The Estate</Link></li>
              <li><Link href="/v2/lake-house" style={{ color: 'inherit' }}>The Lake House</Link></li>
              <li><Link href="/v2/townhomes" style={{ color: 'inherit' }}>2BR Townhome</Link></li>
              <li><Link href="/v2/townhomes" style={{ color: 'inherit' }}>1BR Townhome</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Visit
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><Link href="/v2/about" style={{ color: 'inherit' }}>About Lora</Link></li>
              <li><Link href="/v2" style={{ color: 'inherit' }}>Reviews</Link></li>
              <li><Link href="/v2/contact" style={{ color: 'inherit' }}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Contact
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><a href="tel:7069229958" style={{ color: 'inherit' }}>706.922.9958</a></li>
              <li className="break-all"><a href="mailto:sdvacationrentalproperties@gmail.com" style={{ color: 'inherit' }}>sdvacationrentalproperties@gmail.com</a></li>
              <li>PO Box 2111<br />Augusta, GA 30903</li>
            </ul>
          </div>
        </div>
        <div
          className="flex justify-between items-center mt-10 pt-6 text-[10px] tracking-[0.12em] uppercase opacity-60"
          style={{ borderTop: '1px solid rgba(253,250,243,0.1)' }}
        >
          <div>© {new Date().getFullYear()} Chigoe Creek Retreat</div>
          <div>Privacy · Cancellation</div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/Footer.tsx
git commit -m "feat(v2): add Footer with 4-column layout and legal row

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 6: Build the `AvailabilityForm` component

Floating form with Property / Check-in / Check-out / Guests / Submit. Submit navigates to `/v2/contact` with query params for pre-fill.

**Files:**
- Create: `app/v2/_components/AvailabilityForm.tsx`

- [ ] **Step 1: Create `app/v2/_components/AvailabilityForm.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PROPERTY_OPTIONS = [
  { value: '', label: 'All four properties' },
  { value: 'estate', label: 'The Estate' },
  { value: 'lake-house', label: 'The Lake House' },
  { value: 'townhome-2br', label: '2BR Townhome' },
  { value: 'townhome-1br', label: '1BR Townhome' },
];

export function AvailabilityForm() {
  const router = useRouter();
  const [property, setProperty] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (property) params.set('property', property);
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    if (guests) params.set('guests', guests);
    router.push(`/v2/contact${params.toString() ? '?' + params.toString() : ''}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_0.9fr_200px] border w-full max-w-[980px] mx-auto"
      style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', boxShadow: '0 18px 48px rgba(0,0,0,0.18)' }}
    >
      <label className="p-5 border-b md:border-b-0 md:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Property</div>
        <select
          value={property}
          onChange={e => setProperty(e.target.value)}
          className="text-sm w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        >
          {PROPERTY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>

      <label className="p-5 border-b md:border-b-0 md:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Check-in</div>
        <input
          type="date"
          value={checkin}
          onChange={e => setCheckin(e.target.value)}
          className="text-sm w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <label className="p-5 border-b md:border-b-0 md:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Check-out</div>
        <input
          type="date"
          value={checkout}
          onChange={e => setCheckout(e.target.value)}
          className="text-sm w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <label className="p-5 border-b md:border-b-0 md:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Guests</div>
        <input
          type="number"
          min={1}
          max={12}
          value={guests}
          onChange={e => setGuests(e.target.value)}
          className="text-sm w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <button
        type="submit"
        className="text-[11px] tracking-[0.15em] uppercase font-bold flex items-center justify-center gap-2 py-4"
        style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
      >
        Check Availability →
      </button>
    </form>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/AvailabilityForm.tsx
git commit -m "feat(v2): add AvailabilityForm — property/dates/guests with router push

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 7: Build the `PropertyCard` component

Tile component used in the home property grid and in the "sister properties" section. Image + meta-line + name + description + specs.

**Files:**
- Create: `app/v2/_components/PropertyCard.tsx`

- [ ] **Step 1: Create `app/v2/_components/PropertyCard.tsx`**

```tsx
import Image from 'next/image';
import Link from 'next/link';

export type PropertyCardData = {
  href: string;
  number: string;          // "01"
  badge?: string;          // "Flagship" / "Masters"
  name: string;            // "The Estate"
  nameAccent?: string;     // italic accent — defaults to last word of name
  description: string;
  beds: string;
  baths: string;
  sleeps: string;
  priceLine: string;       // "From $1,200/n" or "POA"
  image: string;           // /images/...
  imageAlt: string;
};

export function PropertyCard({ data }: { data: PropertyCardData }) {
  return (
    <Link href={data.href} className="block group no-underline" style={{ color: 'inherit' }}>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(15,35,22,0.45) 100%)' }} />
        {data.badge && (
          <div
            className="absolute top-3.5 left-3.5 px-2.5 py-1 text-[9px] font-bold tracking-[0.15em] uppercase z-[2]"
            style={{ background: 'var(--v2-cream)', color: 'var(--v2-ink)' }}
          >
            {data.badge}
          </div>
        )}
      </div>
      <div className="pt-4 pl-1">
        <div className="flex justify-between items-baseline mb-1.5 text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>
          <span>— No. {data.number}</span>
          <span>{data.priceLine}</span>
        </div>
        <h3 className="text-[22px] mb-2 leading-tight font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          {data.name}
        </h3>
        <p className="text-xs leading-relaxed mb-3 min-h-[36px]" style={{ color: 'var(--v2-ink-mid)' }}>
          {data.description}
        </p>
        <div
          className="flex justify-between pt-3 text-[10px] tracking-[0.12em] uppercase"
          style={{ borderTop: '1px solid var(--v2-line)', color: 'var(--v2-ink-light)' }}
        >
          <span><strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.beds}</strong> Bd</span>
          <span><strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.baths}</strong> Ba</span>
          <span>Sleeps <strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.sleeps}</strong></span>
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/PropertyCard.tsx
git commit -m "feat(v2): add PropertyCard tile component

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 8: Build the `WhyUs` component (3-column with italic numerals)

**Files:**
- Create: `app/v2/_components/WhyUs.tsx`

- [ ] **Step 1: Create `app/v2/_components/WhyUs.tsx`**

```tsx
type Reason = { num: string; title: string; body: string };

const REASONS: Reason[] = [
  {
    num: '1',
    title: 'Direct Booking, Honest Pricing',
    body: 'No platform fees, no service charges, no surge pricing. Call Lora directly at 706.922.9958 — the price you\'re quoted is the price you pay.',
  },
  {
    num: '2',
    title: 'One Host, Four Properties',
    body: 'Lora has owned and managed all four properties since 2014. You\'ll talk to her, not a call center. Same person on the phone, same person at check-in.',
  },
  {
    num: '3',
    title: 'Local Knowledge',
    body: 'Where to eat after a long Masters round. Where to launch your boat on Clarks Hill. The shortest walk to the South Gate. Lora\'s been here longer than the websites have.',
  },
];

export function WhyUs() {
  return (
    <section className="py-24 px-8 text-center" style={{ background: 'var(--v2-cream-warm)' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
          — Why Chigoe Creek
        </div>
        <h2
          className="text-4xl mb-14 font-normal tracking-[0.04em] uppercase leading-tight"
          style={{ fontFamily: 'var(--v2-font-display)' }}
        >
          Owner-managed, since the beginning.
        </h2>
        <div className="grid md:grid-cols-3 gap-12 text-left">
          {REASONS.map(r => (
            <div key={r.num}>
              <div className="flex items-start gap-3 mb-4">
                <div className="text-[56px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
                  {r.num}<span className="italic">.</span>
                </div>
                <h3 className="text-[22px] leading-tight font-normal mt-2 max-w-[200px]" style={{ fontFamily: 'var(--v2-font-display)' }}>
                  {r.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/WhyUs.tsx
git commit -m "feat(v2): add WhyUs 3-column with italic numerals

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 9: Build the `ReviewBlock` component

Dark hunter green section with up to 3 reviews. Configurable so it can be reused on property pages with property-specific reviews.

**Files:**
- Create: `app/v2/_components/ReviewBlock.tsx`

- [ ] **Step 1: Create `app/v2/_components/ReviewBlock.tsx`**

```tsx
export type Review = { quote: string; author: string; meta: string };

type Props = {
  title: string;
  titleAccent?: string;          // italic suffix
  eyebrow?: string;              // default "Guest Reviews"
  reviews: Review[];
};

export function ReviewBlock({ title, titleAccent, eyebrow = 'Guest Reviews', reviews }: Props) {
  return (
    <section className="py-24 px-8" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
      <div className="max-w-[1100px] mx-auto text-center">
        <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-brass-light)' }}>
          — {eyebrow}
        </div>
        <h2 className="text-[38px] leading-tight mb-12 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          {title}{titleAccent && <> <em style={{ color: 'var(--v2-brass-light)' }}>{titleAccent}</em></>}
        </h2>
        <div className={`grid gap-8 text-left ${reviews.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {reviews.map((r, i) => (
            <div key={i} className="pt-7" style={{ borderTop: '1px solid rgba(212,184,122,0.3)' }}>
              <div className="text-sm mb-3 tracking-[0.12em]" style={{ color: 'var(--v2-brass-light)' }}>★ ★ ★ ★ ★</div>
              <p className="text-[16px] leading-relaxed italic mb-4" style={{ fontFamily: 'var(--v2-font-display)' }}>
                "{r.quote}"
              </p>
              <div className="text-[10px] tracking-[0.15em] uppercase opacity-60">— {r.author} · {r.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/ReviewBlock.tsx
git commit -m "feat(v2): add ReviewBlock for dark hunter green review sections

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 10: Build the `TrustStrip` component

Italic numeral stat row.

**Files:**
- Create: `app/v2/_components/TrustStrip.tsx`

- [ ] **Step 1: Create `app/v2/_components/TrustStrip.tsx`**

```tsx
type Stat = { num: string; desc: string };

const STATS: Stat[] = [
  { num: '12', desc: 'Years Hosting' },
  { num: '04', desc: 'Properties' },
  { num: '22', desc: 'Five-Star Reviews' },
  { num: '0',  desc: 'Platform Fees' },
];

export function TrustStrip() {
  return (
    <section className="py-14 px-8 text-center" style={{ background: 'var(--v2-cream)', borderTop: '1px solid var(--v2-line)', borderBottom: '1px solid var(--v2-line)' }}>
      <div className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
        — By the Numbers
      </div>
      <div className="flex justify-center items-center gap-12 flex-wrap">
        {STATS.map(s => (
          <div key={s.desc} className="flex flex-col items-center">
            <div className="text-[36px] leading-none" style={{ fontFamily: 'var(--v2-font-display)' }}>
              <em style={{ color: 'var(--v2-forest)' }}>{s.num}</em>.
            </div>
            <div className="text-[10px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>
              {s.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/TrustStrip.tsx
git commit -m "feat(v2): add TrustStrip italic numeral stat row

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 11: Build the `PropertyHero` component (gallery grid)

5-image grid: 1 large + 4 small with "View all photos" overlay.

**Files:**
- Create: `app/v2/_components/PropertyHero.tsx`

- [ ] **Step 1: Create `app/v2/_components/PropertyHero.tsx`**

```tsx
import Image from 'next/image';

export type GalleryImage = { src: string; alt: string };

type Props = {
  images: [GalleryImage, GalleryImage, GalleryImage, GalleryImage, GalleryImage];
  totalCount: number;
};

export function PropertyHero({ images, totalCount }: Props) {
  return (
    <section className="px-8 pt-6 pb-2" style={{ background: 'var(--v2-cream)' }}>
      <div className="grid grid-cols-3 grid-rows-2 gap-1.5 h-[446px] relative">
        <div className="row-span-2 relative overflow-hidden">
          <Image src={images[0].src} alt={images[0].alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority />
        </div>
        {images.slice(1).map((img, i) => (
          <div key={i} className="relative overflow-hidden">
            <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
          </div>
        ))}
        <div
          className="absolute bottom-4 right-4 px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase font-semibold"
          style={{ background: 'rgba(253,250,243,0.95)', color: 'var(--v2-ink)' }}
        >
          View all {totalCount} photos →
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/PropertyHero.tsx
git commit -m "feat(v2): add PropertyHero gallery grid (1 large + 4 small)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 12: Build the `BookingCard` component

Sticky booking card for property pages. Price, dates, guests, "Check Availability" — submits to `/v2/contact?property=…&checkin=…&checkout=…&guests=…`.

**Files:**
- Create: `app/v2/_components/BookingCard.tsx`

- [ ] **Step 1: Create `app/v2/_components/BookingCard.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  propertySlug: 'estate' | 'lake-house' | 'townhome-1br' | 'townhome-2br';
  priceLine: string;          // "$1,200"
  pricePer: string;           // "/ night"
  priceMeta: string;          // "Masters week from $POA · 3-night minimum"
};

export function BookingCard({ propertySlug, priceLine, pricePer, priceMeta }: Props) {
  const router = useRouter();
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ property: propertySlug, guests });
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    router.push(`/v2/contact?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-7 sticky top-6"
      style={{ background: 'var(--v2-cream)', border: '1px solid var(--v2-ink)', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-baseline gap-2 pb-4 mb-4" style={{ borderBottom: '1px solid var(--v2-line)' }}>
        <div>
          <div>
            <span className="text-[34px] font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{priceLine}</span>
            <span className="text-xs tracking-[0.12em] uppercase ml-1" style={{ color: 'var(--v2-ink-light)' }}>{pricePer}</span>
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--v2-ink-light)' }}>{priceMeta}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px mb-3.5" style={{ background: 'var(--v2-line)', border: '1px solid var(--v2-line)' }}>
        <label className="p-3" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Check-in</div>
          <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} className="text-[13px] w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
        <label className="p-3" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Check-out</div>
          <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} className="text-[13px] w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
        <label className="p-3 col-span-2" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Guests</div>
          <input type="number" min={1} max={12} value={guests} onChange={e => setGuests(e.target.value)} className="text-[13px] w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
      </div>

      <button
        type="submit"
        className="block w-full py-3.5 text-[11px] tracking-[0.18em] uppercase font-bold text-center mt-1.5"
        style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
      >
        Check Availability →
      </button>

      <div className="text-center text-[11px] mt-3.5" style={{ color: 'var(--v2-ink-light)' }}>
        Or call directly · <a href="tel:7069229958" style={{ fontFamily: 'var(--v2-font-display)', fontSize: '14px', color: 'var(--v2-ink)' }}>706.922.9958</a>
      </div>
    </form>
  );
}
```

- [ ] **Step 2: Verify**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/_components/BookingCard.tsx
git commit -m "feat(v2): add sticky BookingCard with router submit

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 13: Build the home page (`app/v2/page.tsx`)

Replaces the placeholder. Composes Topbar / Hero / AvailabilityForm / Properties grid / WhyUs / Host editorial / ReviewBlock / TrustStrip / Footer.

**Files:**
- Modify: `app/v2/page.tsx`

- [ ] **Step 1: Replace `app/v2/page.tsx` entirely**

```tsx
import Image from 'next/image';
import { Topbar } from './_components/Topbar';
import { Footer } from './_components/Footer';
import { AvailabilityForm } from './_components/AvailabilityForm';
import { PropertyCard, type PropertyCardData } from './_components/PropertyCard';
import { WhyUs } from './_components/WhyUs';
import { ReviewBlock } from './_components/ReviewBlock';
import { TrustStrip } from './_components/TrustStrip';

const PROPERTIES: PropertyCardData[] = [
  {
    href: '/v2/estate',
    number: '01',
    badge: 'Flagship',
    name: 'The Estate',
    description: '6,270 sq ft on a private wooded lot. Pool, saltwater spa.',
    beds: '6', baths: '5', sleeps: '6',
    priceLine: 'From $1,200/n',
    image: '/images/estate/exterior-front.jpg',
    imageAlt: 'The Estate exterior',
  },
  {
    href: '/v2/lake-house',
    number: '02',
    name: 'The Lake House',
    description: 'Private dock on Clarks Hill Lake. Three secluded acres.',
    beds: '4', baths: '2', sleeps: '8',
    priceLine: 'From $450/n',
    image: '/images/lake-house/hero-featured.jpg',
    imageAlt: 'Lake House waterfront',
  },
  {
    href: '/v2/townhomes',
    number: '03',
    badge: 'Masters',
    name: '2BR Townhome',
    description: 'Walking distance to the South Gate. Gated community.',
    beds: '2', baths: '1.5', sleeps: '4',
    priceLine: 'POA',
    image: '/images/townhomes/hero-featured-2.jpg',
    imageAlt: '2BR Masters Townhome',
  },
  {
    href: '/v2/townhomes',
    number: '04',
    badge: 'Masters',
    name: '1BR Townhome',
    description: 'Same gated community. Perfect for a couple.',
    beds: '1', baths: '1.5', sleeps: '2',
    priceLine: 'POA',
    image: '/images/townhomes/hero-featured-1.jpg',
    imageAlt: '1BR Masters Townhome',
  },
];

export default function V2Home() {
  return (
    <>
      <Topbar />

      {/* HERO */}
      <section className="relative" style={{ minHeight: 600 }}>
        <Image
          src="/images/estate/hero-featured.jpg"
          alt="The Estate at golden hour"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,35,22,0.05) 0%, rgba(15,35,22,0.55) 100%)' }} />
        <div className="relative z-10 px-8 pt-20 pb-32 text-center max-w-[760px] mx-auto" style={{ color: 'var(--v2-cream)' }}>
          <div className="text-[10px] tracking-[0.35em] uppercase opacity-80 mb-5">— Augusta · Georgia · Established 2014</div>
          <h1 className="text-[78px] leading-none mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            An estate. A lake.<br />
            Two townhomes <em style={{ color: 'var(--v2-brass-light)' }}>at the South Gate.</em>
          </h1>
          <p className="text-[15px] opacity-85 max-w-[540px] mx-auto leading-relaxed">
            Four owner-managed properties for Masters week and beyond. Direct booking. No platforms, no fees, no middlemen.
          </p>
        </div>

        {/* Floating availability form */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 px-10 z-20">
          <AvailabilityForm />
        </div>
      </section>

      {/* PROPERTIES */}
      <section className="px-8 pb-20" style={{ paddingTop: 130, background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10 px-2">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase mb-3 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
                — Our Properties
              </div>
              <h2 className="text-5xl leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
                Four <em style={{ color: 'var(--v2-forest)' }}>distinct retreats.</em>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROPERTIES.map(p => <PropertyCard key={p.href + p.number} data={p} />)}
          </div>
        </div>
      </section>

      <WhyUs />

      {/* HOST EDITORIAL */}
      <section className="py-32 px-8 text-center" style={{ background: 'var(--v2-cream)' }}>
        <div className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
          — A Note from Lora
        </div>
        <blockquote className="text-[32px] leading-relaxed italic max-w-[820px] mx-auto mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}>
          "I bought the first property in 2014 to host my own family during Masters week. Then friends asked. Then their friends. Twelve years later, I'm still the only person who answers when you call."
        </blockquote>
        <div className="text-[18px] italic" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-forest)' }}>— Lora</div>
        <div className="text-[11px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>
          Owner & Manager · Chigoe Creek Retreat
        </div>
      </section>

      <ReviewBlock
        title="Returning guests,"
        titleAccent="year after year."
        reviews={[
          { quote: "Simply the perfect location to stay for the Masters. Lora was responsive and great to work with.", author: 'Steve W.', meta: '2018 Masters' },
          { quote: "This house was amazing. Within 10 mins of anything you need but so secluded it gives you ultimate privacy.", author: 'Brenda L.', meta: 'Lake House' },
          { quote: "Couldn't imagine a better place to stay during The Masters. Wouldn't stay anywhere else.", author: 'Gary M.', meta: 'Masters Repeat Guest' },
        ]}
      />

      <TrustStrip />

      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2`
Expected: `200`. Open the page in a browser — hero photo, headline, availability form, 4-up property grid, why-us, host blockquote, reviews (dark green), trust strip, footer.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/page.tsx
git commit -m "feat(v2): build home page composing all shared components

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 14: Build the Estate property page (`app/v2/estate/page.tsx`)

Renders gallery hero, property header with sticky booking card, description, amenities, location, property-specific reviews, sister properties, JSON-LD.

**Files:**
- Create: `app/v2/estate/page.tsx`

- [ ] **Step 1: Create `app/v2/estate/page.tsx`**

```tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { PropertyHero } from '../_components/PropertyHero';
import { BookingCard } from '../_components/BookingCard';
import { ReviewBlock } from '../_components/ReviewBlock';

export const metadata: Metadata = {
  title: 'The Estate — Chigoe Creek Retreat',
  description: '6,270 sq ft luxury estate on six wooded acres, twenty minutes from Augusta National. Pool, saltwater spa, six bedrooms.',
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'VacationRental',
  name: 'Chigoe Creek Retreat — The Estate',
  description: '6,270 sq ft luxury estate on six wooded acres, twenty minutes from Augusta National.',
  url: 'https://chigoecreek.com/v2/estate',
  telephone: '+1-706-922-9958',
  numberOfRooms: 6,
  floorSize: { '@type': 'QuantitativeValue', value: 6270, unitCode: 'FTK' },
};

const SISTER = [
  { href: '/v2/lake-house', meta: '— No. 02 · Sleeps 8', name: 'The Lake House', image: '/images/lake-house/hero-featured.jpg' },
  { href: '/v2/townhomes', meta: '— No. 03 · Sleeps 4', name: '2BR Townhome', image: '/images/townhomes/hero-featured-2.jpg' },
  { href: '/v2/townhomes', meta: '— No. 04 · Sleeps 2', name: '1BR Townhome', image: '/images/townhomes/hero-featured-1.jpg' },
];

export default function EstatePage() {
  return (
    <>
      <Topbar />

      {/* Breadcrumb */}
      <div className="px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', color: 'var(--v2-ink-light)' }}>
        <Link href="/v2" style={{ color: 'inherit' }}>Properties</Link>
        <span className="mx-3 opacity-40">/</span>
        <span style={{ color: 'var(--v2-ink)' }}>The Estate</span>
      </div>

      <PropertyHero
        totalCount={9}
        images={[
          { src: '/images/estate/exterior-front.jpg', alt: 'Estate front exterior' },
          { src: '/images/estate/exterior-aerial.jpg', alt: 'Estate aerial view' },
          { src: '/images/estate/foyer.jpg', alt: 'Foyer entry' },
          { src: '/images/estate/kitchen-granite.jpg', alt: 'Granite kitchen' },
          { src: '/images/estate/dining-room.jpg', alt: 'Dining room' },
        ]}
      />

      {/* Property header */}
      <section className="px-8 pt-12 pb-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">
          <div>
            <div className="flex gap-4 items-center text-[11px] tracking-[0.15em] uppercase mb-4" style={{ color: 'var(--v2-ink-light)' }}>
              <span className="px-3 py-1.5 text-[10px] font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>Flagship</span>
              <span>— Property No. 01</span>
            </div>
            <h1 className="text-[64px] leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              The <em style={{ color: 'var(--v2-forest)' }}>Estate.</em>
            </h1>
            <p className="text-sm mb-7" style={{ color: 'var(--v2-ink-mid)' }}>
              <span style={{ color: 'var(--v2-brass)' }}>◆</span> Appling, Georgia · 20 min to Augusta National South Gate
            </p>

            <div className="grid grid-cols-5 max-w-[720px] py-5" style={{ borderTop: '1px solid var(--v2-ink)', borderBottom: '1px solid var(--v2-line)' }}>
              {[
                { num: '6,270', lbl: 'Sq Ft' },
                { num: '6', lbl: 'Bedrooms' },
                { num: '5', lbl: 'Bathrooms' },
                { num: '6', lbl: 'Sleeps' },
                { num: '3', lbl: 'Min Nights' },
              ].map((s, i, arr) => (
                <div key={s.lbl} className="text-center px-2" style={{ borderRight: i < arr.length - 1 ? '1px solid var(--v2-line)' : 'none' }}>
                  <div className="text-[32px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.num}</div>
                  <div className="text-[10px] tracking-[0.15em] uppercase mt-1.5" style={{ color: 'var(--v2-ink-light)' }}>{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <BookingCard
            propertySlug="estate"
            priceLine="$1,200"
            pricePer="/ night"
            priceMeta="Masters week from $POA · 3-night minimum"
          />
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— The Property</div>
            <h2 className="text-4xl leading-tight mb-7 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              A private retreat <em style={{ color: 'var(--v2-forest)' }}>on six acres.</em>
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>
              <p>Set on a wooded six-acre lot in Appling, just twenty minutes from Augusta National's South Gate, the Estate is the largest of Lora's four properties — six bedrooms, five bathrooms, a heated pool, and a saltwater spa.</p>
              <p>The main house spans 6,270 square feet across two levels. The kitchen opens into a great room with a stone fireplace and twenty-foot ceilings. Every bedroom has its own en-suite. The primary suite, on the main floor, has a soaking tub, a steam shower, and direct access to the pool deck.</p>
              <p>Outside, the saltwater pool and spa are heated year-round. A covered outdoor kitchen with a built-in gas grill and pizza oven sits beside a stone fireplace and a long farm table for al-fresco dining.</p>
            </div>
          </div>
          <aside>
            <div className="p-6" style={{ background: 'var(--v2-cream-warm)', borderLeft: '3px solid var(--v2-forest)' }}>
              <div className="text-[10px] tracking-[0.2em] uppercase mb-3 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Quick Facts</div>
              <ul className="text-[13px] leading-loose list-none p-0 m-0" style={{ color: 'var(--v2-ink-mid)' }}>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Sleeps:</strong> 6 (max 12 with guests)</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Min stay:</strong> 3 nights · 5 for Masters</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Pets:</strong> Considered</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Check-in:</strong> 4pm</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Check-out:</strong> 11am</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Pool:</strong> Heated year-round</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream-warm)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Amenities</div>
          <h2 className="text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Everything you'd <em style={{ color: 'var(--v2-forest)' }}>expect, and more.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { h: 'The House', items: ['6 Bedrooms', '5 Bathrooms', 'Stone fireplace', 'Gourmet kitchen', 'Smart TVs in every room', 'Office / library'] },
              { h: 'Outdoors', items: ['Heated saltwater pool', 'Saltwater spa', 'Outdoor kitchen', 'Pizza oven', 'Stone fireplace', 'Six wooded acres'] },
              { h: 'Comfort', items: ['Egyptian cotton linens', 'Plush bath robes', 'Filtered water', 'Keurig & espresso', 'Fully stocked kitchen', 'High-speed Wi-Fi'] },
              { h: 'Practical', items: ['Self check-in', 'EV charger (Tesla)', 'Washer & dryer', 'Iron & board', 'Pet-friendly (on request)', 'Pool fence available'] },
            ].map(cat => (
              <div key={cat.h}>
                <h4 className="text-base mb-3.5 pb-2 font-normal" style={{ fontFamily: 'var(--v2-font-display)', borderBottom: '1px solid var(--v2-ink)' }}>{cat.h}</h4>
                <ul className="text-[13px] leading-relaxed list-none p-0 m-0" style={{ color: 'var(--v2-ink-mid)' }}>
                  {cat.items.map(i => <li key={i}><span className="opacity-40">— </span>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Location</div>
            <h2 className="text-4xl mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              Twenty minutes from <em style={{ color: 'var(--v2-forest)' }}>the South Gate.</em>
            </h2>
            <ul className="list-none p-0 m-0">
              {[
                ['Augusta National South Gate', '— 20 min · 14 mi'],
                ['Downtown Augusta', '— 25 min · 18 mi'],
                ['Augusta Regional Airport', '— 30 min · 22 mi'],
                ['Clarks Hill Lake (Lake House)', '— 8 min · 5 mi'],
                ['Evans, GA (groceries & dining)', '— 12 min · 7 mi'],
                ['Eubank Drive entrance', '— Property gate'],
              ].map(([place, dist]) => (
                <li key={place} className="flex justify-between items-baseline py-3.5 text-[13px]" style={{ borderBottom: '1px solid var(--v2-line)' }}>
                  <span className="text-base" style={{ fontFamily: 'var(--v2-font-display)' }}>{place}</span>
                  <span className="text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>{dist}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3]">
            <Image src="/images/shared/lake-map.jpg" alt="Map showing property location near Augusta National" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ReviewBlock
        title="Stays at the Estate,"
        titleAccent="every one a five-star."
        eyebrow="Estate Reviews"
        reviews={[
          { quote: "This house was amazing. Beautiful home and property. Within 10 mins of anything you need but so secluded.", author: 'Brenda L.', meta: 'December 2024' },
          { quote: "Very serene and beautiful property. We have gone back for a second stay. Lora makes sure you are comfortable.", author: 'Donna A.', meta: 'October 2024' },
        ]}
      />

      {/* Sister properties */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Or Choose Another</div>
          <h2 className="text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Lora's <em style={{ color: 'var(--v2-forest)' }}>three other properties.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SISTER.map(s => (
              <Link key={s.name} href={s.href} className="block no-underline" style={{ color: 'inherit' }}>
                <div className="relative aspect-[5/4]">
                  <Image src={s.image} alt={s.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="pt-3.5">
                  <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>{s.meta}</div>
                  <div className="text-[22px] mt-1 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
    </>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2/estate`
Expected: `200`. Browser check: gallery, header with sticky booking card, description, amenities, location list, reviews, sister tiles, footer.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/estate/page.tsx
git commit -m "feat(v2): build Estate property detail page

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 15: Build the Lake House page (`app/v2/lake-house/page.tsx`)

Same template structure as Estate, with Lake House content.

**Files:**
- Create: `app/v2/lake-house/page.tsx`

- [ ] **Step 1: Create `app/v2/lake-house/page.tsx`** — copy the structure of `app/v2/estate/page.tsx` from Task 14 with these substitutions:
  - Page title metadata: `'The Lake House — Chigoe Creek Retreat'`
  - JSON-LD `name`: `'Chigoe Creek Retreat — Private Lake House'`, `numberOfRooms: 4`, `floorSize.value: 2528`, `url: '.../v2/lake-house'`
  - Breadcrumb: `'The Lake House'`
  - Gallery images (5): `/images/lake-house/hero-featured.jpg`, `outdoor-kitchen.jpg`, `living-room-fireplace.jpg`, `master-bath-clawfoot.jpg`, `covered-deck.jpg`. `totalCount={9}`.
  - Header badge: `'Waterfront'` (no badge if simpler — keep removed). `Property No. 02`. Headline: `The <em>Lake House.</em>`. Location: `'Appling, Georgia · Private dock on Clarks Hill Lake'`.
  - Specs: `2,528 / 4 / 2 / 8 / 2` (Sq Ft / Bedrooms / Bathrooms / Sleeps / Min Nights)
  - BookingCard: `propertySlug="lake-house"`, `priceLine="$450"`, `pricePer="/ night"`, `priceMeta="2-night minimum · Masters week from $POA"`
  - Description headline: `Your own slice of <em>Clarks Hill Lake.</em>` Three paragraphs adapted from current site (private wooded 4-bedroom, master suite with king and clawfoot, granite kitchen with fireplace; outdoor kitchen with deck and grill; 20-25 min to Augusta National).
  - Quick Facts sidebar: Sleeps 8, Min stay 2 nights · 4 for Masters, Pets considered, Check-in 4pm, Check-out 11am, Boat dock private.
  - Amenities columns:
    - "The House": ['4 Bedrooms', '2 Bathrooms', 'Stone fireplace', 'Granite kitchen', 'Master clawfoot tub', 'Smart TV']
    - "Outdoors": ['Private boat dock', 'Outdoor kitchen', 'Built-in grill', 'Covered deck', 'Three wooded acres', 'Lakefront access']
    - "Comfort": ['Plush linens', 'Bath robes', 'Keurig & coffee', 'Stocked kitchen', 'Wi-Fi', 'Lakeview rooms']
    - "Practical": ['Self check-in', 'Washer & dryer', 'Boat trailer parking', 'Iron & board', 'Pet-friendly (on request)', 'Family-friendly']
  - Location section title: `Twenty minutes from <em>downtown Augusta.</em>` Nearby list:
    - `Augusta National South Gate — 25 min · 18 mi`
    - `Downtown Augusta — 25 min · 18 mi`
    - `Evans, GA (restaurants) — 10 min · 6 mi`
    - `Clarks Hill Lake — Property dock`
    - `Augusta Regional Airport — 30 min · 22 mi`
  - Reviews: eyebrow `Lake House Reviews`, title `Returning lake guests,` accent `every one a five-star.` Reviews:
    - `{ quote: 'This house was amazing. Beautiful home and property. We spent every morning and night on the amazing deck.', author: 'Brenda L.', meta: 'Lake House guest' }`
    - `{ quote: 'Very serene and beautiful property. Lora makes sure you are comfortable. Beautiful gardens, love the rural feeling.', author: 'Donna A.', meta: 'Repeat guest' }`
  - Sister properties: Estate, 2BR Townhome, 1BR Townhome (with their respective images and slugs).

- [ ] **Step 2: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2/lake-house`
Expected: `200`.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/lake-house/page.tsx
git commit -m "feat(v2): build Lake House property page

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 16: Build the Townhomes page (`app/v2/townhomes/page.tsx`)

Two units stacked using the same property-detail block twice.

**Files:**
- Create: `app/v2/townhomes/page.tsx`

- [ ] **Step 1: Create `app/v2/townhomes/page.tsx`**

Mirror the v1 townhomes layout but in the v2 design language:
- Topbar
- Breadcrumb (`Properties / Townhomes`)
- Brief intro section (centered eyebrow + headline + lede): `Two Masters townhomes,` `at the South Gate.` Lede: `Both units sit inside the same gated community, walking distance from Augusta National. Choose by group size.`
- Two `<UnitBlock>` sections — one for the 2BR (No. 03) and one for the 1BR (No. 04). Each is a self-contained section that includes: gallery (use the single hero image as a 5-image grid by repeating — acceptable for now since we only have 2 hero photos), property header with badge `Masters`, BookingCard, key specs, short description, amenities, location list (shared between both units).
- Location list (shared): South Gate (5 min walk), Washington Road dining, downtown Augusta (10 min), Augusta National (5 min), Augusta Medical District (8 min).
- Reviews block (shared between units, eyebrow `Masters Week Reviews`): three Masters reviews from v1.
- Sister properties: Estate + Lake House.
- Footer.

For brevity in the plan, define a small inline helper inside the file:

```tsx
type UnitProps = {
  number: '03' | '04';
  slug: 'townhome-2br' | 'townhome-1br';
  name: string;
  nameAccent: string;
  description: string;
  beds: string;
  baths: string;
  sleeps: string;
  sqft: string;
  priceLine: string;
  priceMeta: string;
  heroImage: string;
};

function UnitBlock({ unit }: { unit: UnitProps }) {
  return (
    <section className="py-16 px-8 border-t" style={{ borderColor: 'var(--v2-line)', background: unit.number === '03' ? 'var(--v2-cream)' : 'var(--v2-cream-warm)' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
        <div>
          <div className="relative aspect-[4/3] mb-8">
            <Image src={unit.heroImage} alt={unit.name} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
          </div>
          <div className="flex gap-4 items-center text-[11px] tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--v2-ink-light)' }}>
            <span className="px-3 py-1.5 text-[10px] font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>Masters</span>
            <span>— Property No. {unit.number}</span>
          </div>
          <h2 className="text-[52px] leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            {unit.name} <em style={{ color: 'var(--v2-forest)' }}>{unit.nameAccent}</em>
          </h2>
          <p className="text-[15px] mb-6 leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>{unit.description}</p>
          <div className="grid grid-cols-4 max-w-[560px] py-5" style={{ borderTop: '1px solid var(--v2-ink)', borderBottom: '1px solid var(--v2-line)' }}>
            {[
              { num: unit.beds, lbl: 'Bedrooms' },
              { num: unit.baths, lbl: 'Bathrooms' },
              { num: unit.sleeps, lbl: 'Sleeps' },
              { num: unit.sqft, lbl: 'Sq Ft' },
            ].map((s, i, arr) => (
              <div key={s.lbl} className="text-center px-2" style={{ borderRight: i < arr.length - 1 ? '1px solid var(--v2-line)' : 'none' }}>
                <div className="text-[28px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.num}</div>
                <div className="text-[10px] tracking-[0.15em] uppercase mt-1.5" style={{ color: 'var(--v2-ink-light)' }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <BookingCard propertySlug={unit.slug} priceLine={unit.priceLine} pricePer="" priceMeta={unit.priceMeta} />
      </div>
    </section>
  );
}
```

Then export `default function TownhomesPage()` rendering Topbar, breadcrumb, intro, two `<UnitBlock>` sections (2BR first, 1BR second), shared location section, ReviewBlock, sister, Footer.

Unit data:
```ts
const UNITS: UnitProps[] = [
  {
    number: '03', slug: 'townhome-2br',
    name: '2BR', nameAccent: 'Townhome.',
    description: 'Stunning 1,100 sq ft townhome with 2 bedrooms and 1½ baths. Ideal for two couples or a small family during Augusta events. Same gated community and renovated interior as the 1BR. Private patio with gas BBQ.',
    beds: '2', baths: '1.5', sleeps: '4', sqft: '1,100',
    priceLine: 'POA', priceMeta: 'Masters week only · 3–5 night minimum',
    heroImage: '/images/townhomes/hero-featured-2.jpg',
  },
  {
    number: '04', slug: 'townhome-1br',
    name: '1BR', nameAccent: 'Townhome.',
    description: 'Newly remodeled 1-bedroom, 1½-bath townhome with open kitchen, dining, and living area. Queen bed, fully equipped kitchen, washer/dryer, and a small private patio with gas BBQ.',
    beds: '1', baths: '1.5', sleeps: '2', sqft: '~700',
    priceLine: 'POA', priceMeta: 'Masters week only · 3–5 night minimum',
    heroImage: '/images/townhomes/hero-featured-1.jpg',
  },
];
```

- [ ] **Step 2: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2/townhomes`
Expected: `200`.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/townhomes/page.tsx
git commit -m "feat(v2): build Townhomes page with stacked 2BR + 1BR units

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 17: Build the Contact page (`app/v2/contact/page.tsx` + `contact-client.tsx`)

Re-skin of v1 contact, sharing logic via `lib/availability-request.ts`. Reads `?property=`, `?checkin=`, `?checkout=`, `?guests=` query params.

**Files:**
- Create: `app/v2/contact/page.tsx`
- Create: `app/v2/contact/contact-client.tsx`

- [ ] **Step 1: Create `app/v2/contact/page.tsx`**

```tsx
import { Suspense } from 'react';
import ContactClient from './contact-client';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';

export const metadata = {
  title: 'Reserve — Chigoe Creek Retreat',
  description: 'Check availability and request a stay at one of Lora\'s four properties.',
};

export default function V2ContactPage() {
  return (
    <>
      <Topbar />
      <Suspense fallback={null}>
        <ContactClient />
      </Suspense>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Create `app/v2/contact/contact-client.tsx`**

```tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { DayPicker, type DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import {
  PROPERTY_MAP,
  PROPERTIES,
  fmtDate,
  validateEmail,
  validatePhone,
  isCompleteRange,
} from '@/lib/availability-request';

export default function ContactClient() {
  const searchParams = useSearchParams();
  const prefilledProperty = PROPERTY_MAP[searchParams.get('property') ?? ''] ?? '';
  const prefilledGuests = searchParams.get('guests') ?? '';

  // Pre-fill date range from query params
  const initialRange: DateRange | undefined = (() => {
    const ci = searchParams.get('checkin');
    const co = searchParams.get('checkout');
    if (!ci || !co) return undefined;
    const from = new Date(ci);
    const to = new Date(co);
    if (isNaN(from.getTime()) || isNaN(to.getTime())) return undefined;
    return { from, to };
  })();

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    property: prefilledProperty,
    dates: initialRange?.from && initialRange?.to ? `${fmtDate(initialRange.from)} – ${fmtDate(initialRange.to)}` : '',
    guests: prefilledGuests,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ email: '', phone: '' });
  const [touched, setTouched] = useState({ email: false, phone: false });

  const [dateRange, setDateRange] = useState<DateRange | undefined>(initialRange);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const calendarInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showCalendar) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) setShowCalendar(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showCalendar]);

  useEffect(() => {
    if (!showCalendar || !calendarInnerRef.current) return;
    const months = calendarInnerRef.current.querySelector('.rdp-months') as HTMLElement | null;
    if (months) {
      months.style.flexWrap = 'nowrap';
      months.style.gap = '1.25rem';
    }
  }, [showCalendar]);

  const handleRangeSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    if (isCompleteRange(range)) {
      setFormData(p => ({ ...p, dates: `${fmtDate(range.from)} – ${fmtDate(range.to)}` }));
      setTimeout(() => setShowCalendar(false), 250);
    } else {
      setFormData(p => ({ ...p, dates: '' }));
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateLabel = dateRange?.from
    ? isCompleteRange(dateRange)
      ? `${fmtDate(dateRange.from)} – ${fmtDate(dateRange.to)}`
      : `${fmtDate(dateRange.from)} → pick check-out`
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);
    setTouched({ email: true, phone: true });
    setErrors({ email: emailErr, phone: phoneErr });
    if (emailErr || phoneErr) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero strip */}
      <section className="py-16 px-8 text-center" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
        <div className="text-[10px] tracking-[0.25em] uppercase mb-3.5 font-semibold" style={{ color: 'var(--v2-brass-light)' }}>— Reserve</div>
        <h1 className="text-5xl leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          Check availability.
        </h1>
        <p className="text-[14px] opacity-80 max-w-[520px] mx-auto leading-relaxed">
          Lora answers personally. Most inquiries get a response within a few hours.
        </p>
      </section>

      {/* Form */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream)' }}>
        {submitted ? (
          <div className="max-w-xl mx-auto p-12 text-center" style={{ background: 'var(--v2-cream-warm)' }}>
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-3xl mb-3 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>Inquiry sent.</h2>
            <p style={{ color: 'var(--v2-ink-mid)' }}>Lora will be in touch shortly. Or call directly: <a href="tel:7069229958" style={{ color: 'var(--v2-forest)', fontFamily: 'var(--v2-font-display)' }}>706.922.9958</a>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-10" style={{ background: 'var(--v2-cream)', border: '1px solid var(--v2-line)' }}>
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Full Name *</div>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="w-full p-3 outline-none"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                />
              </label>
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Email *</div>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => {
                    const v = e.target.value;
                    setFormData(p => ({ ...p, email: v }));
                    if (touched.email) setErrors(p => ({ ...p, email: validateEmail(v) }));
                  }}
                  onBlur={() => {
                    setTouched(p => ({ ...p, email: true }));
                    setErrors(p => ({ ...p, email: validateEmail(formData.email) }));
                  }}
                  className="w-full p-3 outline-none"
                  style={{
                    background: 'transparent',
                    border: `1px solid ${touched.email && errors.email ? '#dc2626' : 'var(--v2-line)'}`,
                    fontFamily: 'var(--v2-font-display)',
                    fontSize: 16,
                  }}
                />
                {touched.email && errors.email && <p className="text-[11px] mt-1.5 font-semibold" style={{ color: '#dc2626' }}>{errors.email}</p>}
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Phone</div>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => {
                    const v = e.target.value;
                    setFormData(p => ({ ...p, phone: v }));
                    if (touched.phone) setErrors(p => ({ ...p, phone: validatePhone(v) }));
                  }}
                  onBlur={() => {
                    setTouched(p => ({ ...p, phone: true }));
                    setErrors(p => ({ ...p, phone: validatePhone(formData.phone) }));
                  }}
                  className="w-full p-3 outline-none"
                  style={{
                    background: 'transparent',
                    border: `1px solid ${touched.phone && errors.phone ? '#dc2626' : 'var(--v2-line)'}`,
                    fontFamily: 'var(--v2-font-display)',
                    fontSize: 16,
                  }}
                />
                {touched.phone && errors.phone && <p className="text-[11px] mt-1.5 font-semibold" style={{ color: '#dc2626' }}>{errors.phone}</p>}
              </label>
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Guests *</div>
                <input
                  required
                  type="number"
                  min={1}
                  max={12}
                  value={formData.guests}
                  onChange={e => setFormData(p => ({ ...p, guests: e.target.value }))}
                  className="w-full p-3 outline-none"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                />
              </label>
            </div>

            <label className="block mb-5">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Property *</div>
              <select
                required
                value={formData.property}
                onChange={e => setFormData(p => ({ ...p, property: e.target.value }))}
                className="w-full p-3 outline-none"
                style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
              >
                <option value="">Select a property…</option>
                {PROPERTIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>

            {/* Date range picker */}
            <div className="mb-5">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Desired Dates *</div>
              <div className="relative" ref={calendarRef}>
                <button
                  type="button"
                  onClick={() => setShowCalendar(v => !v)}
                  className="w-full p-3 text-left flex items-center gap-2.5"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', color: dateLabel ? 'var(--v2-ink)' : 'var(--v2-ink-light)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                >
                  <svg className="w-4 h-4 shrink-0" style={{ color: 'var(--v2-brass)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="flex-1 truncate">{dateLabel ?? 'Select check-in → check-out'}</span>
                </button>
                {showCalendar && (
                  <div className="absolute z-50 mt-2 overflow-x-auto" style={{ background: 'var(--v2-cream)', boxShadow: '0 18px 48px rgba(0,0,0,0.18)', border: '1px solid var(--v2-line)', left: 0, minWidth: 'min(660px, calc(100vw - 2rem))' }}>
                    <div className="p-4" ref={calendarInnerRef}>
                      <DayPicker mode="range" selected={dateRange} onSelect={handleRangeSelect} disabled={{ before: today }} numberOfMonths={2} pagedNavigation showOutsideDays={false} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <label className="block mb-7">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Notes</div>
              <textarea
                rows={4}
                value={formData.message}
                onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                className="w-full p-3 outline-none"
                style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-body)', fontSize: 14, resize: 'vertical' }}
              />
            </label>

            <button type="submit" className="w-full py-4 text-[11px] tracking-[0.18em] uppercase font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
              Send Inquiry →
            </button>
            <p className="text-center text-[11px] mt-3.5" style={{ color: 'var(--v2-ink-light)' }}>
              Or call Lora · <a href="tel:7069229958" style={{ fontFamily: 'var(--v2-font-display)', fontSize: 14, color: 'var(--v2-ink)' }}>706.922.9958</a>
            </p>
          </form>
        )}
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 4: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2/contact`
Expected: `200`. Open in browser:
- Form renders
- Calendar opens with two months side-by-side
- Email validation triggers on blur with bad value
- Phone validation triggers on blur with `123`
- `?property=estate&guests=4` pre-fills property + guests
- `?checkin=2026-05-15&checkout=2026-05-20` pre-fills the date range

- [ ] **Step 5: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/contact/page.tsx app/v2/contact/contact-client.tsx
git commit -m "feat(v2): build contact page with shared validation + query pre-fill

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 18: Build the About page (`app/v2/about/page.tsx`)

Hero with Lora portrait, letter from Lora, properties grid, trust strip, footer.

**Files:**
- Create: `app/v2/about/page.tsx`

- [ ] **Step 1: Create `app/v2/about/page.tsx`**

```tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { PropertyCard, type PropertyCardData } from '../_components/PropertyCard';
import { TrustStrip } from '../_components/TrustStrip';

export const metadata: Metadata = {
  title: 'About Lora — Chigoe Creek Retreat',
  description: 'Owner-managed since 2014. The story of Lora and the four properties.',
};

const PROPERTIES: PropertyCardData[] = [
  { href: '/v2/estate', number: '01', badge: 'Flagship', name: 'The Estate', description: '6,270 sq ft on six wooded acres.', beds: '6', baths: '5', sleeps: '6', priceLine: 'From $1,200/n', image: '/images/estate/exterior-front.jpg', imageAlt: 'The Estate' },
  { href: '/v2/lake-house', number: '02', name: 'The Lake House', description: 'Private dock on Clarks Hill Lake.', beds: '4', baths: '2', sleeps: '8', priceLine: 'From $450/n', image: '/images/lake-house/hero-featured.jpg', imageAlt: 'The Lake House' },
  { href: '/v2/townhomes', number: '03', badge: 'Masters', name: '2BR Townhome', description: 'Walking distance to the South Gate.', beds: '2', baths: '1.5', sleeps: '4', priceLine: 'POA', image: '/images/townhomes/hero-featured-2.jpg', imageAlt: '2BR Townhome' },
  { href: '/v2/townhomes', number: '04', badge: 'Masters', name: '1BR Townhome', description: 'Same gated community as the 2BR.', beds: '1', baths: '1.5', sleeps: '2', priceLine: 'POA', image: '/images/townhomes/hero-featured-1.jpg', imageAlt: '1BR Townhome' },
];

export default function V2AboutPage() {
  return (
    <>
      <Topbar />

      {/* HERO */}
      <section className="relative" style={{ minHeight: 480 }}>
        <Image src="/images/shared/welcome.jpg" alt="Welcome to Chigoe Creek Retreat" fill sizes="100vw" priority className="object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,35,22,0.1) 0%, rgba(15,35,22,0.65) 100%)' }} />
        <div className="relative z-10 px-8 py-32 text-center max-w-[760px] mx-auto" style={{ color: 'var(--v2-cream)' }}>
          <div className="text-[10px] tracking-[0.35em] uppercase opacity-80 mb-5">— About</div>
          <h1 className="text-[64px] leading-none mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            An owner-managed retreat,<br />
            <em style={{ color: 'var(--v2-brass-light)' }}>since 2014.</em>
          </h1>
        </div>
      </section>

      {/* LETTER FROM LORA */}
      <section className="py-32 px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-[760px] mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold text-center" style={{ color: 'var(--v2-ink-light)' }}>— A Letter from Lora</div>
          <div className="space-y-6 text-[17px] leading-relaxed" style={{ color: 'var(--v2-ink-mid)', fontFamily: 'var(--v2-font-display)' }}>
            <p>I bought the first townhome in 2014, just before that year's Masters. My family had outgrown hotel rooms, and the gated community a few minutes from Augusta National's South Gate caught my eye. We hosted ourselves that first week.</p>
            <p>The next year, friends asked if they could rent it. Then their friends. By 2017 I had two units in the same gated community.</p>
            <p>The Estate came in 2019 — six bedrooms on a wooded six-acre lot, the kind of place a family of twelve could actually fit. The Lake House came in 2022, on Clarks Hill, with the private dock and three secluded acres I'd been daydreaming about.</p>
            <p>Twelve years, four properties, no platforms. I still answer when you call.</p>
          </div>
          <div className="text-center mt-10">
            <div className="text-[20px] italic" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-forest)' }}>— Lora</div>
            <div className="text-[11px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>Owner & Manager</div>
          </div>
        </div>
      </section>

      {/* PROPERTIES GRID */}
      <section className="py-20 px-8" style={{ background: 'var(--v2-cream-warm)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-3 font-semibold text-center" style={{ color: 'var(--v2-ink-light)' }}>— The Four Properties</div>
          <h2 className="text-4xl mb-10 text-center font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Four <em style={{ color: 'var(--v2-forest)' }}>distinct retreats.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROPERTIES.map(p => <PropertyCard key={p.href + p.number} data={p} />)}
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* CTA */}
      <section className="py-20 px-8 text-center" style={{ background: 'var(--v2-cream)' }}>
        <h2 className="text-4xl mb-5 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          Ready to book <em style={{ color: 'var(--v2-forest)' }}>your stay?</em>
        </h2>
        <p className="mb-7" style={{ color: 'var(--v2-ink-mid)' }}>Call Lora directly, or send an inquiry.</p>
        <Link href="/v2/contact" className="inline-block px-8 py-3.5 text-[11px] tracking-[0.18em] uppercase font-bold no-underline" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
          Check Availability
        </Link>
      </section>

      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 3: Verify in browser**

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/v2/about`
Expected: `200`.

- [ ] **Step 4: Commit**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git add app/v2/about/page.tsx
git commit -m "feat(v2): build About Lora page with letter, properties, trust strip

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Task 19: Final verification — all routes return 200, v1 unchanged, TypeScript clean

- [ ] **Step 1: TypeScript final pass**

Run: `/Users/jamesfarmer/projectsv2/tic/creek-retreat/node_modules/.bin/tsc --noEmit --project /Users/jamesfarmer/projectsv2/tic/creek-retreat/tsconfig.json`
Expected: Zero errors.

- [ ] **Step 2: All routes 200**

Run:
```bash
for path in "/" "/estate" "/lake-house" "/townhomes" "/about" "/contact" "/v2" "/v2/estate" "/v2/lake-house" "/v2/townhomes" "/v2/about" "/v2/contact"; do
  printf "%-25s " "$path"
  curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3003$path"
done
```
Expected: every path returns `200`.

- [ ] **Step 3: v1 visual diff sanity check**

Open `localhost:3003/` and `localhost:3003/contact` in a browser. They should look identical to before — same hunter-green hero, same property cards, same contact form layout. No regressions.

- [ ] **Step 4: v2 contact form parity**

Open `localhost:3003/v2/contact?property=estate&guests=4&checkin=2026-05-15&checkout=2026-05-20`. Confirm:
- Property dropdown is pre-set to "The Estate"
- Guests field shows `4`
- "Desired Dates" shows `May 15, 2026 – May 20, 2026`
- Email field rejects `notanemail` on blur with red border + error
- Phone field rejects `123` on blur with red border + error

- [ ] **Step 5: v2 noindex check**

Run: `curl -s http://localhost:3003/v2 | grep -i "noindex"`
Expected: a meta tag with `noindex` is present (Next.js renders `<meta name="robots" content="noindex,follow">` from the layout's metadata).

- [ ] **Step 6: Final commit (only if any cleanup edits needed)**

```bash
cd /Users/jamesfarmer/projectsv2/tic/creek-retreat
git status
# If clean, no commit needed.
# If there are minor fixes:
git add -A
git commit -m "chore(v2): final verification fixes

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
```

---

## Self-Review

**Spec coverage:** All 6 pages have implementation tasks (Tasks 13–18). Shared components have implementation tasks (Tasks 3–12). Shared validation lib has Task 2. Design tokens + layout have Task 1. SEO/AI guardrails (`noindex`, JSON-LD) covered in Tasks 1, 14. v1 untouched verified in Task 19.

**Placeholder scan:** No "TBD", "TODO", "implement later." Task 15 references Task 14's structure but provides a complete substitution table for every change rather than just "similar to Task 14."

**Type consistency:** `PropertyCardData`, `Review`, `GalleryImage`, `UnitProps` all defined where used. `propertySlug` literal type (`'estate' | 'lake-house' | 'townhome-1br' | 'townhome-2br'`) matches the keys in `PROPERTY_MAP` (Task 2). Pricing strings are plain strings, not numbers — matches the spec's "static placeholder text" decision.

**Open question / known limitation:** Tailwind 4 utility classes used throughout the components reference values like `text-[10px]` and `tracking-[0.25em]`. These are arbitrary values that Tailwind 4 supports natively. If JIT issues arise during build, fall back to inline `style={{}}` for those properties.
