import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { PropertyHero } from '../_components/PropertyHero';
import { BookingCard } from '../_components/BookingCard';
import { ReviewBlock } from '../_components/ReviewBlock';

export const metadata: Metadata = {
  title: 'The Lake House — Private Dock on Clarks Hill',
  description:
    'Private waterfront home on Clarks Hill Lake with private boat dock, outdoor kitchen, and three secluded acres. Sleeps 8. Direct booking — 706-922-9958.',
  alternates: { canonical: 'https://chigoecreek.com/v2/lake-house' },
  openGraph: {
    images: [{ url: '/images/lake-house/hero-featured.jpg', width: 1920, height: 1080, alt: 'Lake House on Clarks Hill' }],
  },
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'VacationRental',
  name: 'Chigoe Creek Retreat — Private Lake House',
  description: '2,528 sq ft waterfront home on Clarks Hill Lake with private boat dock, outdoor kitchen, and three secluded acres.',
  url: 'https://chigoecreek.com/v2/lake-house',
  telephone: '+1-706-922-9958',
  numberOfRooms: 4,
  floorSize: { '@type': 'QuantitativeValue', value: 2528, unitCode: 'FTK' },
};

const SISTER = [
  { href: '/v2/estate', meta: '— No. 01 · Sleeps 6', name: 'The Estate', image: '/images/estate/exterior-front.jpg' },
  { href: '/v2/townhomes', meta: '— No. 03 · Sleeps 4', name: '2BR Townhome', image: '/images/townhomes/hero-featured-2.jpg' },
  { href: '/v2/townhomes', meta: '— No. 04 · Sleeps 2', name: '1BR Townhome', image: '/images/townhomes/hero-featured-1.jpg' },
];

export default function LakeHousePage() {
  return (
    <>
      <Topbar />

      <div className="px-5 sm:px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', color: 'var(--v2-ink-light)' }}>
        <Link href="/v2" style={{ color: 'inherit' }}>Properties</Link>
        <span className="mx-3 opacity-40">/</span>
        <span style={{ color: 'var(--v2-ink)' }}>The Lake House</span>
      </div>

      <PropertyHero
        totalCount={9}
        images={[
          { src: '/images/lake-house/hero-featured.jpg', alt: 'Lake House waterfront' },
          { src: '/images/lake-house/outdoor-kitchen.jpg', alt: 'Outdoor kitchen' },
          { src: '/images/lake-house/living-room-fireplace.jpg', alt: 'Living room with fireplace' },
          { src: '/images/lake-house/master-bath-clawfoot.jpg', alt: 'Master bath with clawfoot tub' },
          { src: '/images/lake-house/covered-deck.jpg', alt: 'Covered deck' },
        ]}
      />

      <section className="px-5 sm:px-8 pt-8 sm:pt-12 pb-6 sm:pb-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
          <div>
            <div className="flex gap-4 items-center text-[11px] tracking-[0.15em] uppercase mb-4" style={{ color: 'var(--v2-ink-light)' }}>
              <span className="px-3 py-1.5 text-[10px] font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>Waterfront</span>
              <span>— Property No. 02</span>
            </div>
            <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              The <em style={{ color: 'var(--v2-forest)' }}>Lake House.</em>
            </h1>
            <p className="text-sm mb-7" style={{ color: 'var(--v2-ink-mid)' }}>
              <span style={{ color: 'var(--v2-brass)' }}>◆</span> Appling, Georgia · Private dock on Clarks Hill Lake
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-5 max-w-[720px] py-4 sm:py-5" style={{ borderTop: '1px solid var(--v2-ink)', borderBottom: '1px solid var(--v2-line)' }}>
              {[
                { num: '2,528', lbl: 'Sq Ft' },
                { num: '4', lbl: 'Bedrooms' },
                { num: '2', lbl: 'Bathrooms' },
                { num: '8', lbl: 'Sleeps' },
                { num: '2', lbl: 'Min Nights' },
              ].map((s, i, arr) => (
                <div key={s.lbl} className="text-center px-2" style={{ borderRight: i < arr.length - 1 ? '1px solid var(--v2-line)' : 'none' }}>
                  <div className="text-[22px] sm:text-[28px] lg:text-[32px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.num}</div>
                  <div className="text-[10px] tracking-[0.15em] uppercase mt-1.5" style={{ color: 'var(--v2-ink-light)' }}>{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <BookingCard
            propertySlug="lake-house"
            priceLine="$450"
            pricePer="/ night"
            priceMeta="2-night minimum · Masters week from $POA"
          />
        </div>
      </section>

      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— The Property</div>
            <h2 className="text-3xl sm:text-4xl leading-tight mb-7 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              Your own slice of <em style={{ color: 'var(--v2-forest)' }}>Clarks Hill Lake.</em>
            </h2>
            <div className="space-y-5 text-[15px] leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>
              <p>This private wooded 4-bedroom, 2-bath waterfront home is available year-round for vacation stays and Augusta events including IronMan, Arts in the Heart, Westobou, and The Masters.</p>
              <p>The first-floor master suite features a king bed, custom-built furniture, a flat-screen TV, and a spa-like bath with tiled dual shower heads and a claw-foot soaking tub. The gourmet kitchen has granite countertops, stainless appliances, and a breakfast bar that opens to the living room with stone fireplace.</p>
              <p>Outside, a spacious covered deck with a built-in outdoor kitchen sits above the lakeside dock — the kind of place where you cook the day&apos;s catch, watch the water, and listen to the frogs sing you to sleep.</p>
              <p>The home is an easy 20–25 minute drive from Augusta National and downtown Augusta. Just 10–15 minutes from Evans for restaurants and groceries.</p>
            </div>
          </div>
          <aside>
            <div className="p-6" style={{ background: 'var(--v2-cream-warm)', borderLeft: '3px solid var(--v2-forest)' }}>
              <div className="text-[10px] tracking-[0.2em] uppercase mb-3 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Quick Facts</div>
              <ul className="text-[13px] leading-loose list-none p-0 m-0" style={{ color: 'var(--v2-ink-mid)' }}>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Sleeps:</strong> 8</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Min stay:</strong> 2 nights · 4 for Masters</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Pets:</strong> Considered</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Check-in:</strong> 4pm</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Check-out:</strong> 11am</li>
                <li><strong style={{ color: 'var(--v2-ink)' }}>Boat dock:</strong> Private</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream-warm)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Amenities</div>
          <h2 className="text-3xl sm:text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Built for life <em style={{ color: 'var(--v2-forest)' }}>on the water.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { h: 'The House', items: ['4 Bedrooms', '2 Bathrooms', 'Stone fireplace', 'Granite kitchen', 'Master clawfoot tub', 'Smart TV'] },
              { h: 'Outdoors', items: ['Private boat dock', 'Outdoor kitchen', 'Built-in grill', 'Covered deck', 'Three wooded acres', 'Lakefront access'] },
              { h: 'Comfort', items: ['Plush linens', 'Bath robes', 'Keurig & coffee', 'Stocked kitchen', 'Wi-Fi', 'Lakeview rooms'] },
              { h: 'Practical', items: ['Self check-in', 'Washer & dryer', 'Boat trailer parking', 'Iron & board', 'Pet-friendly (on request)', 'Family-friendly'] },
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

      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Location</div>
            <h2 className="text-3xl sm:text-4xl mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              Twenty minutes from <em style={{ color: 'var(--v2-forest)' }}>downtown Augusta.</em>
            </h2>
            <ul className="list-none p-0 m-0">
              {[
                ['Augusta National South Gate', '— 25 min · 18 mi'],
                ['Downtown Augusta', '— 25 min · 18 mi'],
                ['Evans, GA (restaurants)', '— 10 min · 6 mi'],
                ['Clarks Hill Lake', '— Property dock'],
                ['Augusta Regional Airport', '— 30 min · 22 mi'],
              ].map(([place, dist]) => (
                <li key={place} className="flex justify-between items-baseline py-3.5 text-[13px]" style={{ borderBottom: '1px solid var(--v2-line)' }}>
                  <span className="text-base" style={{ fontFamily: 'var(--v2-font-display)' }}>{place}</span>
                  <span className="text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>{dist}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3]">
            <Image src="/images/shared/lake-map.jpg" alt="Map showing the Lake House on Clarks Hill" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ReviewBlock
        title="Returning lake guests,"
        titleAccent="every one a five-star."
        eyebrow="Lake House Reviews"
        reviews={[
          { quote: 'This house was amazing. Beautiful home and property. We spent every morning and night on the amazing deck.', author: 'Brenda L.', meta: 'Lake House guest' },
          { quote: 'Very serene and beautiful property. Lora makes sure you are comfortable. Beautiful gardens, love the rural feeling.', author: 'Donna A.', meta: 'Repeat guest' },
        ]}
      />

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
