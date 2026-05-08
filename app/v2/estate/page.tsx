import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { PropertyHero } from '../_components/PropertyHero';
import { BookingCard } from '../_components/BookingCard';
import { ReviewBlock } from '../_components/ReviewBlock';

export const metadata: Metadata = {
  title: 'The Estate — 6,270 sq ft Private Retreat',
  description:
    '6,270 sq ft luxury estate on six wooded acres, twenty minutes from Augusta National. Pool, saltwater spa, six bedrooms. Direct booking with Lora — 706-922-9958.',
  alternates: { canonical: 'https://chigoecreek.com/v2/estate' },
  openGraph: {
    images: [{ url: '/images/estate/hero-featured.jpg', width: 1920, height: 1080, alt: 'The Estate at golden hour' }],
  },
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
      <div className="px-5 sm:px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', color: 'var(--v2-ink-light)' }}>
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
      <section className="px-5 sm:px-8 pt-8 sm:pt-12 pb-6 sm:pb-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
          <div>
            <div className="flex gap-4 items-center text-[11px] tracking-[0.15em] uppercase mb-4" style={{ color: 'var(--v2-ink-light)' }}>
              <span className="px-3 py-1.5 text-[10px] font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>Flagship</span>
              <span>— Property No. 01</span>
            </div>
            <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              The <em style={{ color: 'var(--v2-forest)' }}>Estate.</em>
            </h1>
            <p className="text-sm mb-7" style={{ color: 'var(--v2-ink-mid)' }}>
              <span style={{ color: 'var(--v2-brass)' }}>◆</span> Appling, Georgia · 20 min to Augusta National South Gate
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-5 max-w-[720px] py-4 sm:py-5" style={{ borderTop: '1px solid var(--v2-ink)', borderBottom: '1px solid var(--v2-line)' }}>
              {[
                { num: '6,270', lbl: 'Sq Ft' },
                { num: '6', lbl: 'Bedrooms' },
                { num: '5', lbl: 'Bathrooms' },
                { num: '6', lbl: 'Sleeps' },
                { num: '3', lbl: 'Min Nights' },
              ].map((s, i, arr) => (
                <div key={s.lbl} className="text-center px-2" style={{ borderRight: i < arr.length - 1 ? '1px solid var(--v2-line)' : 'none' }}>
                  <div className="text-[22px] sm:text-[28px] lg:text-[32px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.num}</div>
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
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— The Property</div>
            <h2 className="text-3xl sm:text-4xl leading-tight mb-7 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              A private retreat <em style={{ color: 'var(--v2-forest)' }}>on six acres.</em>
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>
              <p>Set on a wooded six-acre lot in Appling, just twenty minutes from Augusta National&apos;s South Gate, the Estate is the largest of Lora&apos;s four properties — six bedrooms, five bathrooms, a heated pool, and a saltwater spa.</p>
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
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream-warm)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Amenities</div>
          <h2 className="text-3xl sm:text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Everything you&apos;d <em style={{ color: 'var(--v2-forest)' }}>expect, and more.</em>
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
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Location</div>
            <h2 className="text-3xl sm:text-4xl mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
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
          { quote: 'This house was amazing. Beautiful home and property. Within 10 mins of anything you need but so secluded.', author: 'Brenda L.', meta: 'December 2024' },
          { quote: 'Very serene and beautiful property. We have gone back for a second stay. Lora makes sure you are comfortable.', author: 'Donna A.', meta: 'October 2024' },
        ]}
      />

      {/* Sister properties */}
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Or Choose Another</div>
          <h2 className="text-3xl sm:text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Lora&apos;s <em style={{ color: 'var(--v2-forest)' }}>three other properties.</em>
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
