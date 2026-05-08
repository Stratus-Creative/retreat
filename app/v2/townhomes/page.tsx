import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { BookingCard } from '../_components/BookingCard';
import { ReviewBlock } from '../_components/ReviewBlock';

export const metadata: Metadata = {
  title: 'Masters Townhomes — Steps from Augusta National',
  description:
    'Two Masters week townhomes in a gated community steps from the South Gate of Augusta National Golf Club. 1BR sleeps 2, 2BR sleeps 4. Direct booking with Lora — 706-922-9958.',
  alternates: { canonical: 'https://chigoecreek.com/v2/townhomes' },
  openGraph: {
    images: [{ url: '/images/townhomes/hero-featured-2.jpg', width: 1920, height: 1080, alt: '2BR Masters Townhome' }],
  },
};

const ldJson = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'VacationRental',
      name: 'Chigoe Creek Retreat — 2BR Masters Townhome',
      description: 'Stunning 1,100 sq ft townhome with 2 bedrooms and 1½ baths, in a gated community steps from the South Gate of Augusta National Golf Club.',
      url: 'https://chigoecreek.com/v2/townhomes',
      telephone: '+1-706-922-9958',
      numberOfRooms: 2,
      floorSize: { '@type': 'QuantitativeValue', value: 1100, unitCode: 'FTK' },
    },
    {
      '@type': 'VacationRental',
      name: 'Chigoe Creek Retreat — 1BR Masters Townhome',
      description: 'Newly remodeled 1-bedroom, 1½-bath townhome in the same gated community as the 2BR. Perfect for a couple attending Masters week.',
      url: 'https://chigoecreek.com/v2/townhomes',
      telephone: '+1-706-922-9958',
      numberOfRooms: 1,
    },
  ],
};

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
  bgTone: 'light' | 'warm';
};

const UNITS: UnitProps[] = [
  {
    number: '03', slug: 'townhome-2br',
    name: '2BR', nameAccent: 'Townhome.',
    description: 'Stunning 1,100 sq ft townhome with 2 bedrooms and 1½ baths. Ideal for two couples or a small family during Augusta events. Same gated community and renovated interior as the 1BR. Private patio with gas BBQ.',
    beds: '2', baths: '1.5', sleeps: '4', sqft: '1,100',
    priceLine: 'POA', priceMeta: 'Masters week only · 3–5 night minimum',
    heroImage: '/images/townhomes/hero-featured-2.jpg',
    bgTone: 'light',
  },
  {
    number: '04', slug: 'townhome-1br',
    name: '1BR', nameAccent: 'Townhome.',
    description: 'Newly remodeled 1-bedroom, 1½-bath townhome with open kitchen, dining, and living area. Queen bed, fully equipped kitchen, washer/dryer, and a small private patio with gas BBQ.',
    beds: '1', baths: '1.5', sleeps: '2', sqft: '~700',
    priceLine: 'POA', priceMeta: 'Masters week only · 3–5 night minimum',
    heroImage: '/images/townhomes/hero-featured-1.jpg',
    bgTone: 'warm',
  },
];

function UnitBlock({ unit }: { unit: UnitProps }) {
  return (
    <section
      className="py-12 sm:py-16 px-5 sm:px-8 border-t"
      style={{
        borderColor: 'var(--v2-line)',
        background: unit.bgTone === 'light' ? 'var(--v2-cream)' : 'var(--v2-cream-warm)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
        <div>
          <div className="relative aspect-[4/3] mb-8">
            <Image src={unit.heroImage} alt={unit.name} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
          </div>
          <div className="flex gap-4 items-center text-[11px] tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--v2-ink-light)' }}>
            <span className="px-3 py-1.5 text-[10px] font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>Masters</span>
            <span>— Property No. {unit.number}</span>
          </div>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[52px] leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            {unit.name} <em style={{ color: 'var(--v2-forest)' }}>{unit.nameAccent}</em>
          </h2>
          <p className="text-[15px] mb-6 leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>{unit.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 max-w-[560px] py-4 sm:py-5" style={{ borderTop: '1px solid var(--v2-ink)', borderBottom: '1px solid var(--v2-line)' }}>
            {[
              { num: unit.beds, lbl: 'Bedrooms' },
              { num: unit.baths, lbl: 'Bathrooms' },
              { num: unit.sleeps, lbl: 'Sleeps' },
              { num: unit.sqft, lbl: 'Sq Ft' },
            ].map((s, i, arr) => (
              <div key={s.lbl} className="text-center px-2" style={{ borderRight: i < arr.length - 1 ? '1px solid var(--v2-line)' : 'none' }}>
                <div className="text-[20px] sm:text-[24px] lg:text-[28px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{s.num}</div>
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

const SISTER = [
  { href: '/v2/estate', meta: '— No. 01 · Sleeps 6', name: 'The Estate', image: '/images/estate/exterior-front.jpg' },
  { href: '/v2/lake-house', meta: '— No. 02 · Sleeps 8', name: 'The Lake House', image: '/images/lake-house/hero-featured.jpg' },
];

export default function TownhomesPage() {
  return (
    <>
      <Topbar />

      <div className="px-5 sm:px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', color: 'var(--v2-ink-light)' }}>
        <Link href="/v2" style={{ color: 'inherit' }}>Properties</Link>
        <span className="mx-3 opacity-40">/</span>
        <span style={{ color: 'var(--v2-ink)' }}>Townhomes</span>
      </div>

      {/* Intro */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 text-center" style={{ background: 'var(--v2-cream)' }}>
        <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Masters Townhomes</div>
        <h1 className="text-[60px] leading-none mb-5 font-normal max-w-[760px] mx-auto" style={{ fontFamily: 'var(--v2-font-display)' }}>
          Two Masters townhomes,<br /><em style={{ color: 'var(--v2-forest)' }}>at the South Gate.</em>
        </h1>
        <p className="text-[15px] max-w-[540px] mx-auto leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>
          Both units sit inside the same gated community, walking distance from Augusta National. Choose by group size.
        </p>
      </section>

      {UNITS.map(unit => <UnitBlock key={unit.slug} unit={unit} />)}

      {/* Shared location */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 border-t" style={{ borderColor: 'var(--v2-line)', background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Location</div>
            <h2 className="text-3xl sm:text-4xl mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
              A five-minute walk to <em style={{ color: 'var(--v2-forest)' }}>the South Gate.</em>
            </h2>
            <ul className="list-none p-0 m-0">
              {[
                ['Augusta National South Gate', '— 5 min walk'],
                ['Augusta National main entrance', '— 5 min drive'],
                ['Washington Road dining', '— 2 min walk'],
                ['Downtown Augusta', '— 10 min drive'],
                ['Augusta Medical District', '— 8 min drive'],
              ].map(([place, dist]) => (
                <li key={place} className="flex justify-between items-baseline py-3.5 text-[13px]" style={{ borderBottom: '1px solid var(--v2-line)' }}>
                  <span className="text-base" style={{ fontFamily: 'var(--v2-font-display)' }}>{place}</span>
                  <span className="text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>{dist}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3]">
            <Image src="/images/shared/properties-overview.jpg" alt="Augusta map showing townhomes near South Gate" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ReviewBlock
        title="Returning Masters guests,"
        titleAccent="every one a five-star."
        eyebrow="Masters Week Reviews"
        reviews={[
          { quote: 'Simply the perfect location to stay for the Masters. Just a short walk to the South Gate. Highly recommended. We\'ll be back.', author: 'Steve W.', meta: '2018 Masters' },
          { quote: "Couldn't imagine a better place to stay during The Masters. The condo is clean, comfortable, has everything you need.", author: 'Gary M.', meta: 'Masters Repeat Guest' },
          { quote: 'Excellent place. Convenient and clean and comfortable! Lora was over the top helpful and welcoming.', author: 'Sandy W.', meta: 'Verified Guest' },
        ]}
      />

      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>— Or Choose Another</div>
          <h2 className="text-3xl sm:text-4xl mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Lora&apos;s <em style={{ color: 'var(--v2-forest)' }}>two larger properties.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {SISTER.map(s => (
              <Link key={s.name} href={s.href} className="block no-underline" style={{ color: 'inherit' }}>
                <div className="relative aspect-[5/4]">
                  <Image src={s.image} alt={s.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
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
