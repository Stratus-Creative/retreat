# Guest Lifecycle Workflows — Chigoe Creek Retreat

**Status:** Design — not yet built
**Audience:** Lora (the operator) and the engineering team
**Last updated:** 2026-05-08

---

## Philosophy

Lora's edge is that she is the host, the manager, and the person who answers the phone. The whole site sells "direct booking, no platforms, no middlemen." Every workflow below is in service of that promise — automation should feel like Lora paying attention, not like a CRM machine. If a workflow makes the experience feel less personal, we don't ship it.

**Three rules:**

1. Speed wins. Acknowledge inquiries within seconds. Notify Lora within seconds. Replying within an hour beats every booking platform's anonymous bot.
2. Templates with personality. Every automated message reads in Lora's voice — first-person, warm, signed.
3. Direct lines stay direct. The phone number is everywhere. SMS is a button-tap away. We never hide Lora behind a contact form.

---

## The 8-stage guest journey

```
┌────────────┐    ┌─────────┐    ┌─────────┐    ┌──────────────┐
│  Discover  │ → │ Inquiry │ → │  Quote  │ → │ Booking +     │
│  (organic) │    │         │    │         │    │ Deposit       │
└────────────┘    └─────────┘    └─────────┘    └──────────────┘
                                                        ↓
┌──────────────┐    ┌──────┐    ┌─────────┐    ┌──────────────┐
│   Retention  │ ← │ Post-│ ← │ In-stay │ ← │  Pre-arrival │
│   (long-term) │    │ stay │    │         │    │  (drip)       │
└──────────────┘    └──────┘    └─────────┘    └──────────────┘
```

| # | Stage | Duration | Primary trigger | Goal |
|---|-------|----------|-----------------|------|
| 1 | Discover | Indefinite | Organic / referral | Land on a property page |
| 2 | Inquiry | Minutes–hours | Form submit | Get into the funnel |
| 3 | Quote | Hours–days | Lora replies | Convert to booking |
| 4 | Booking | Same-day | Guest confirms | Lock the dates + deposit |
| 5 | Pre-arrival | 14d → 0 | Booking confirmed | Calm anxieties, set expectations |
| 6 | In-stay | 1–14 nights | Check-in | Stay reachable |
| 7 | Post-stay | 0–30 days | Check-out | Thank, get review |
| 8 | Retention | 30 days–years | Time-based | Repeat booking |

---

## Stage 1 → 2 — Inquiry submission

**Trigger:** Guest submits the Reserve form on `/v2/contact` (with or without query-pre-fill).

**Goal:** Acknowledge instantly, alert Lora, log everything. No inquiry should ever be lost or feel ignored.

```mermaid
sequenceDiagram
    participant Guest
    participant Site as v2 Contact Form
    participant API as Server Action
    participant DB as Supabase
    participant Resend as Resend (email)
    participant Twilio as Twilio (SMS)
    participant Lora

    Guest->>Site: Submit form
    Site->>API: POST inquiry
    API->>DB: INSERT inquiries (status='new')
    par Auto-acknowledge
        API->>Resend: Send guest auto-ack email
        Resend->>Guest: "Thanks — Lora will respond shortly"
    and Notify Lora
        API->>Resend: Send Lora notification email
        API->>Twilio: SMS Lora with summary
        Resend->>Lora: Inbox notification
        Twilio->>Lora: 📱 SMS w/ guest details
    end
    API-->>Site: 200 OK
    Site->>Guest: "Inquiry sent" confirmation screen
```

### Three things that fire in parallel

**A. Auto-acknowledgement email to the guest** (fires within 2 seconds)

> Subject: Thank you — Lora will be in touch shortly
>
> Hi {guest_first_name},
>
> Thank you for your inquiry about **{property_name}** for {check_in} – {check_out}.
>
> I'll personally reply within a few hours. For Masters-week inquiries, expect a same-day call. If you'd rather talk now, I'm at **706-922-9958**.
>
> See you soon,
> *Lora*
> Owner & Manager · Chigoe Creek Retreat

**B. Notification to Lora — email + SMS**

Email format:
```
NEW INQUIRY · {property_name}
─────────────────────────────
Guest:  {name} · {email} · {phone}
Dates:  {check_in} – {check_out} ({nights} nights)
Guests: {guest_count}
Notes:  {message or "None"}

[Reply via email]  [Mark as quoted]  [View in admin]
```

SMS format (160 chars):
```
CCR inquiry: {first_name} for {property_short} {check_in}–{check_out}
({guests} ppl). Reply OK to ack. Full details emailed.
```

**C. Database insert** — `inquiries` table, status `new`

### Edge cases

- **Email validation fails** — frontend already blocks. Server re-validates as a safety net.
- **Resend down** — log to error table, queue retry, still notify Lora via Twilio. Guest sees "Inquiry received — Lora has been notified" so they don't double-submit.
- **Twilio down** — fall back to email-only, mark notification status in DB so Lora can see what got delivered.
- **Duplicate submissions within 2 minutes** — soft-dedupe by email + property + dates. Don't spam Lora.

---

## Stage 2 → 3 — Quote sent

**Trigger:** Lora opens an inquiry in the admin, marks status `quoted`, sends a reply with pricing.

**Goal:** Convert to booking. Make it easy to say yes.

```mermaid
flowchart LR
    A[Inquiry: status=new] --> B{Lora reviews}
    B -->|Available + makes sense| C[Mark as 'quoted']
    B -->|Booked / declined| D[Mark as 'lost' with reason]
    C --> E[Lora sends quote email<br/>via admin 'Send Quote' button]
    E --> F[Email contains:<br/>- Property summary<br/>- Total price<br/>- Magic link to confirm]
    F --> G{Guest clicks link}
    G -->|Yes| H[Booking flow]
    G -->|No reply 3 days| I[Auto-followup]
    G -->|No reply 7 days| J[Status → 'lost'<br/>add to retention]
```

### Quote email

Sent from Lora's admin with one click. Contains:

- Personal greeting (Lora-voice)
- Recap of the dates + property + guest count
- Total price (rate × nights, taxes, cleaning fee, deposit)
- A **magic link** ("Confirm this booking") that opens a one-page confirmation flow
- Lora's personal phone for direct questions
- "If these dates don't work, I have similar availability on {alternate}…" if applicable

### Auto-followup at T+3 days

If the guest hasn't responded to a quote, send one nudge:

> Subject: Are these dates still working for you?
>
> Hi {first_name} — just wanted to make sure you got my note about {property_name}. Let me know if these dates still work or if you'd like me to look at others. — Lora

After 7 days no response → status flips to `lost`, but the guest stays in the retention pipeline.

---

## Stage 3 → 4 — Booking confirmed

**Trigger:** Guest clicks the magic link in the quote email and confirms; deposit captured.

**Goal:** Lock the dates and trigger the entire pre-arrival sequence.

```mermaid
sequenceDiagram
    participant Guest
    participant App as Magic-link confirmation page
    participant Stripe
    participant DB
    participant Cal as Calendar (iCal feed)
    participant Cron as Vercel Cron
    participant Lora

    Guest->>App: Click magic link
    App->>Guest: Show booking summary + Stripe deposit form
    Guest->>Stripe: Pay deposit
    Stripe-->>App: Webhook (payment succeeded)
    App->>DB: INSERT booking (status='confirmed')
    App->>DB: UPDATE property_calendar (block dates)
    App->>Cal: Generate .ics, attach to confirmation email
    App->>Lora: Notification ("X has booked Y for Z")
    App->>Guest: Confirmation email + receipt
    Note over Cron: Pre-arrival drip auto-scheduled
    App->>DB: INSERT email_schedule (T-14, T-7, T-2, T-day)
```

### Confirmation email contains

- Booking number
- Stay summary (dates, property, guest count)
- Total paid + balance due (and when balance is due)
- Cancellation policy
- `.ics` calendar attachment (so it lands in their phone's calendar)
- "What happens next" — the pre-arrival drip cadence
- Lora's direct number

### Database side-effects

- `bookings` row: status `confirmed`, deposit_paid, balance_due_at
- `property_availability` rows: dates marked unavailable
- `email_schedule` rows: 4 future emails queued (T-14, T-7, T-2, T-day)
- `guest` row: created or updated with this booking attached

---

## Stage 4 → 5 — Pre-arrival drip

**Trigger:** Vercel Cron runs daily at 8am ET, queries `email_schedule` for emails matching today's date, sends each one.

**Goal:** Eliminate guest anxiety before check-in. Set every expectation. Make Lora's life easier on arrival day.

```
booking confirmed
     │
     ├── T-14 days ──→ "Welcome packet"
     │                  Property guide, what to bring, best
     │                  restaurants, parking, Wi-Fi password,
     │                  local recommendations PDF
     │
     ├── T-7 days  ──→ "One week out"
     │                  Weather forecast, suggested groceries,
     │                  property-specific notes (pool heated, etc)
     │
     ├── T-2 days  ──→ "Final logistics"
     │                  Exact arrival window, gate code, "text Lora
     │                  with your ETA at 706-922-9958"
     │
     └── T-day     ──→ "Welcome — we're ready"
                        Door code, parking spot, suggested first-night
                        dinner
```

### Email template structure (each)

- Lora-voice opener
- Days-until-arrival counter ("In just 2 days you'll be here…")
- One concrete actionable thing per email (don't dump everything in one)
- A photo of the property at the top — keeps the excitement alive
- Sign-off with phone

### Why split across 4 emails not 1

- Drip cadence keeps the property top-of-mind without being annoying
- Each email has ONE job — readers actually engage
- If something changes (weather, a property update, a local event), Lora can edit the next email before it sends
- Returning guests can skim; first-timers get the full setup

---

## Stage 5 → 6 — In-stay touchpoints

**Trigger:** Booking moves into `in-stay` status on check-in date (cron flips it).

**Goal:** Stay reachable. Catch problems early. Add small delights.

```
check-in day
     │
     ├── Day 1, 7pm ──→ Text message via Twilio:
     │                  "How's your first night? Anything I can help with?
     │                  Reply here or call 706-922-9958. — Lora"
     │
     ├── Mid-stay (4+ night stays only):
     │                  Local event nudge based on stay-overlap
     │                  - Masters week → practice round reminders
     │                  - General → Saturday farmer's market
     │                  - Lake stays → boat-launch directions
     │
     └── Day-before-checkout, 4pm ──→ Email:
                        Checkout instructions, garbage day reminder,
                        gentle "hope you've enjoyed" tee-up for review request
```

### Why text not email for Day 1

Texts get read. A "how's it going?" email at 7pm goes to spam-or-skim. A text gets glanced at, gets a reply or a smile, and Lora knows guests are settled in.

---

## Stage 6 → 7 — Post-stay

**Trigger:** Cron runs at noon on checkout day; flags booking as `completed`.

**Goal:** Thank guest. Get a review. Plant the seed for next time.

```
checkout day, noon
     │
     ├── Same day ──→ Thank-you email
     │                "It was a pleasure hosting you. Safe travels home."
     │                + photos guests sent or that Lora took
     │
     ├── T+3 days ──→ Review request
     │                One-click links to Google review, Facebook, direct
     │                testimonial form. Pre-filled stars optional.
     │
     ├── T+14 days ──→ "Hope you got home safe"
     │                Soft touch. A photo from the property. No ask.
     │
     └── T+30 days ──→ Retention CTA
                       "5% off your next direct booking — call Lora and
                       mention this email." First retention nudge.
```

### Review request — make it stupid easy

- Big buttons for Google, Facebook
- Pre-built short testimonial they can copy-paste
- ONE form field on the direct testimonial path: "What did you love?"
- No login required, no captcha

### Reviews flow into the site

When a direct testimonial comes in, Lora sees it in admin. She approves it (or edits a typo) and it lands in the `reviews` table. The site reads from there, so the review block on the home page and property pages is always fresh.

---

## Stage 8 — Long-term retention

**Trigger:** Time-based + behavior-based. Cron runs daily and flags guests for outreach.

**Goal:** Repeat bookings. Most of Lora's Masters-week revenue is returning guests.

### Retention triggers

| Trigger | Send | Why |
|---------|------|-----|
| Last stay was Masters week + 6 months ago | "October Masters availability — repeat guests get first dibs before public" | Masters week is THE event. Returning guests should book before public availability opens. |
| Last stay anniversary (1 year) | "It's been a year. Lake's still here, the Estate's still standing." | Warm, no-pressure check-in. |
| Birthday or anniversary (if collected) | Personal note from Lora | Optional — small touch |
| 18 months since last booking | "We miss you" + 5% offer | Last-chance retention before they're considered cold |
| Cold (no stay > 2 years) | Annual newsletter only | Don't burn out the list |

### Returning-guest priority booking

Every Oct 1, Lora's repeat guests get a private email with Masters-week dates 14 days before public availability opens. This is the single biggest retention lever — repeat guests learn that booking direct gets them priority.

```mermaid
flowchart TB
    A[Oct 1] --> B[Cron query: guests where last_stay = Masters AND total_stays > 0]
    B --> C[Send 'Priority Masters Window' email]
    C --> D[Email contains:<br/>- Available dates<br/>- Returning-guest pricing<br/>- 14-day window before public]
    D --> E{Guest books}
    E -->|Yes| F[Locks dates, removes from public availability]
    E -->|No, day 14| G[Public availability opens]
```

---

## Database schema (sketch)

```sql
-- Inquiries: every form submission lands here
create table inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  status text not null default 'new',
    -- 'new' | 'quoted' | 'booked' | 'lost'
  property_slug text not null,
  guest_name text not null,
  guest_email text not null,
  guest_phone text,
  guest_count int,
  check_in date,
  check_out date,
  notes text,
  source text default 'website',
  -- denormalized for retention queries
  guest_id uuid references guests (id)
);

-- Guests: one row per unique person, keyed on email
create table guests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  email text unique not null,
  name text,
  phone text,
  total_stays int default 0,
  last_stay_at date,
  last_property_slug text,
  birthday date,
  anniversary date,
  is_returning boolean default false,
  retention_tier text default 'cold',
    -- 'cold' | 'warm' | 'hot' | 'vip'
  notes text  -- Lora's private notes
);

-- Bookings: confirmed inquiries
create table bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  inquiry_id uuid references inquiries (id),
  guest_id uuid references guests (id) not null,
  property_slug text not null,
  check_in date not null,
  check_out date not null,
  guest_count int not null,
  total_price numeric(10,2),
  deposit_paid numeric(10,2),
  balance_due_at date,
  balance_paid boolean default false,
  status text not null default 'confirmed',
    -- 'confirmed' | 'in-stay' | 'completed' | 'cancelled'
  stripe_payment_intent text,
  ical_token text  -- for /api/bookings/[token]/ical
);

-- Property availability: blocked dates per property
create table property_availability (
  id uuid primary key default gen_random_uuid(),
  property_slug text not null,
  date date not null,
  booking_id uuid references bookings (id),
  reason text,  -- 'booked' | 'maintenance' | 'lora_personal'
  unique (property_slug, date)
);

-- Email schedule: queued automated emails
create table email_schedule (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings (id),
  guest_id uuid references guests (id) not null,
  template_key text not null,
    -- 't_minus_14' | 't_minus_7' | 't_minus_2' | 't_day' | 'thank_you' |
    -- 'review_request' | 'retention_30_day' | etc.
  send_at timestamptz not null,
  sent_at timestamptz,
  status text default 'pending',
    -- 'pending' | 'sent' | 'failed' | 'cancelled'
  error_message text
);

-- Email sends: audit log of every transactional email
create table email_sends (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  guest_id uuid references guests (id),
  template_key text not null,
  to_email text not null,
  resend_id text,
  status text default 'sent',
  opened_at timestamptz,
  clicked_at timestamptz
);

-- Reviews: testimonials Lora has approved
create table reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  approved_at timestamptz,
  booking_id uuid references bookings (id),
  property_slug text,
  guest_name text,  -- "Steve W."
  quote text not null,
  meta text,  -- "2018 Masters" or "Lake House guest"
  stars int default 5,
  show_on_home boolean default false,
  show_on_property boolean default true
);
```

---

## Technical architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                  Chigoe Creek Retreat — Backend                   │
└──────────────────────────────────────────────────────────────────┘

  Form submit
       │
       ▼
  ┌──────────────────────┐
  │ Next.js Server Action│
  │  /v2/contact (POST)  │
  └──────────┬───────────┘
             │
       ┌─────┼──────┬───────────────┐
       ▼     ▼      ▼               ▼
  ┌──────┐ ┌─────┐ ┌──────┐  ┌─────────┐
  │ Sup- │ │ Re- │ │ Twi- │  │ Stripe  │
  │ abase│ │ send│ │ lio  │  │ (book-  │
  │      │ │     │ │      │  │  ings)  │
  └──┬───┘ └──┬──┘ └──┬───┘  └─────────┘
     │        │        │
     │        ▼        ▼
     │     guest    Lora's
     │     inbox     phone
     │
     ▼
  ┌──────────────────────────┐
  │ Vercel Cron (daily 8am)  │
  │  reads email_schedule    │
  │  fires Resend templates  │
  │  flips booking statuses  │
  └──────────────────────────┘
```

### Stack choices

- **Database:** Supabase Postgres. RLS so only the admin role can read sensitive guest data.
- **Email:** Resend. Best DX, $20/mo for the volumes Lora has.
- **SMS:** Twilio. ~$0.01/msg outbound. Two-way SMS via Twilio webhook lets Lora reply directly from her phone and the reply lands in admin.
- **Payments:** Stripe Payment Links. Zero implementation overhead — Lora generates a link per booking, sends it. Webhook captures the success.
- **Cron:** Vercel Cron. One job, runs daily, queries `email_schedule` for due emails.
- **Admin UI:** `/v2/admin/*` routes, auth-gated (Supabase Auth). Lora's only view of incoming inquiries, upcoming arrivals, retention pipeline.

### Why not a full PMS like Lodgify / Hostfully

Cost ($50–200/mo), feature bloat, and undermines the "direct, owner-managed" positioning. The whole point of the redesign is that this is Lora's site. Lora isn't a Hostfully merchant. We build lightweight on top of the stack we already have.

---

## Phased rollout

### P0 — Week 1: Make the form actually work

Without these, the form is misleading. Guests submit, nothing happens.

- [ ] Supabase project created, `inquiries` + `guests` tables migrated
- [ ] Server Action on form submit: insert inquiry, find-or-create guest
- [ ] Resend integrated, two templates: guest auto-ack, Lora notification
- [ ] Twilio SMS notification to Lora
- [ ] Admin route `/v2/admin/inquiries` — table view with status filter
- [ ] Lora can mark inquiry: `quoted` / `lost` (manually, from admin)

**Acceptance:** A test submission produces an email in the test inbox + an SMS to a test phone within 5 seconds. Inquiry visible in admin.

### P1 — Month 1: Pre-arrival drip + post-stay

The whole "stage 4 through 7" automation.

- [ ] `bookings` + `email_schedule` tables
- [ ] Booking confirmation flow (admin: mark inquiry → booked, set price, send confirmation)
- [ ] Vercel Cron job
- [ ] 8 templates: T-14, T-7, T-2, T-day, Day-1 SMS, Day-before-checkout, thank-you, review-request
- [ ] Review-request landing page with one-click Google/Facebook/direct
- [ ] Reviews table + admin to approve them, plus they auto-render on the live site

**Acceptance:** A confirmed booking schedules 8 future emails. A test booking 14 days out fires its first email tomorrow. Lora can see the schedule and edit/cancel any of them from admin.

### P2 — Month 2–3: Quote flow + payments + retention

- [ ] Quote-with-magic-link flow (Lora composes quote in admin, guest gets email with link, link opens confirmation page)
- [ ] Stripe Payment Links for deposit collection
- [ ] Property availability table — calendar visible on property pages (read-only)
- [ ] Retention emails (T+30 day, anniversary, Masters early-access)
- [ ] Returning-guest priority window for Masters week

**Acceptance:** A guest can go inquiry → quote → confirm → deposit-paid in 4 clicks across 4 emails. A returning Masters guest gets a priority email Oct 1, 14 days before public availability.

### P3 — Later: Polish

- [ ] Digital rental agreement (Dropbox Sign / DocuSign)
- [ ] iCal feed (`/api/bookings/[token]/ical`) so guests' calendar apps sync
- [ ] Returning-guest portal — login, see past stays, faster re-booking
- [ ] Two-way SMS (Lora replies to a guest's text via admin, message threading)
- [ ] Analytics dashboard for Lora — inquiries / bookings / conversion / occupancy

---

## Decision points / open questions

These need Lora's input before we ship P0:

1. **Pricing model.** Is pricing static per-property, or seasonal? If seasonal, does Lora want it surfaced on property pages or hidden until quote? **Default: hidden until quote** for now (matches current "POA for Masters" pattern).

2. **Cancellation policy.** What's the rule? 30-day full refund? Non-refundable for Masters? Need this nailed for the booking confirmation email and for the legal-page footer link.

3. **Deposit %.** 25% / 50% / full upfront? Different per property? Different for Masters? **Tentative: 25% deposit + balance due 30 days before check-in.**

4. **Lora's preferred SMS provider.** Twilio, Telnyx, or her existing Verizon Business number with email-to-SMS? Easiest is Twilio, cheapest is email-to-SMS.

5. **Do we want a guest portal?** Login-required? Or magic-link-only? **Tentative: magic-link only.** Logins add friction; this isn't a marketplace, it's a personal hospitality site.

6. **Returning-guest definition.** ≥1 stay completed? ≥2? **Default: ≥1 completed stay = "warm". ≥2 = "hot". ≥3 + good rating = "VIP."**

---

## Failure modes & edge cases

| Failure | Mitigation |
|---------|-----------|
| Resend down at form-submit | Show "received" UI, queue email retry, still fire SMS to Lora so she knows |
| Twilio down | Fall back to email-only, log notification status in DB |
| Guest submits with bad email | Frontend validates; server re-validates; on bad email, Lora is notified anyway with a flag "no auto-ack sent" |
| Duplicate submissions | Soft-dedupe by (email + property + check_in) within 2 minutes |
| Cron job misses a day | Idempotent: each `email_schedule` row has a unique constraint, retries are safe |
| Guest cancels booking | Cancel all pending email_schedule rows for that booking, send cancellation confirmation, reopen property_availability dates |
| Stripe webhook out of order | Use `stripe_payment_intent` as idempotency key |
| Lora goes on vacation | Admin "out of office" toggle — auto-ack mentions response delay; no quote-followups during her OOO window |
| Spam submissions | Rate-limit per IP + honeypot field + hCaptcha if it gets bad |

---

## Metrics to instrument

Once this is live, track:

- **Inquiries / week** — top of funnel
- **Inquiry → quote rate** — Lora's response speed (target: <2hr median)
- **Quote → booking rate** — quote quality (target: >40% on non-Masters, >60% on Masters)
- **Booking → check-in rate** — should be ~100% (cancellations rare)
- **Review submission rate** — % of completed stays that leave a review (target: >50%)
- **Repeat-guest %** — % of bookings that are returning (target: 40%+ for Masters)
- **Median time-to-acknowledge** (form submit → first email) — target: <10 seconds
- **Email open rates by template** — surfaces which emails are doing work and which are noise

---

## How this connects to the existing v2 site

The site as built today is a marketing front. To turn it into a working business tool, we add:

1. **`/v2/contact` form submit** wires to a Server Action that does the P0 workflow (insert + email + SMS).
2. **`/v2/admin/*`** routes get added — auth-gated, only Lora.
3. **Property pages** add a read-only availability calendar fed from `property_availability`.
4. **Reviews** stop being hardcoded in TSX and start reading from the `reviews` table.
5. **A handful of new API routes** for Stripe webhooks, magic-link confirmations, iCal feeds.

None of this requires changing the front-end design we already shipped. The site stays as it is; the back-end grows behind it.

---

## Next step

Get Lora's input on the six open questions above, then ship **P0 in week 1**.

After P0, the site is no longer a brochure — it's a real intake system. Every inquiry is captured, Lora is alerted within seconds, and nothing falls through. That alone is worth the full build.
