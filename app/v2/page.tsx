import type { Metadata } from 'next';
import Image from 'next/image';
import { Topbar } from './_components/Topbar';
import { Footer } from './_components/Footer';
import { AvailabilityForm } from './_components/AvailabilityForm';
import { PropertyCard, type PropertyCardData } from './_components/PropertyCard';
import { WhyUs } from './_components/WhyUs';
import { ReviewBlock } from './_components/ReviewBlock';
import { TrustStrip } from './_components/TrustStrip';

export const metadata: Metadata = {
  title: 'Luxury Vacation Rentals near Augusta National',
  description:
    'Four owner-managed properties in Augusta, GA — The Estate (sleeps 6), Private Lake House (sleeps 8), and two Masters Townhomes at the South Gate. Direct booking, no platform fees. Call Lora at 706-922-9958.',
  alternates: { canonical: 'https://chigoecreek.com/v2' },
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: 'Chigoe Creek Retreat',
  alternateName: 'CCR',
  description:
    'Owner-managed luxury vacation rentals near Augusta, GA. Four distinct properties: a 6,270 sq ft private estate, a lakefront home with private dock on Clarks Hill Lake, and two Masters townhomes steps from the South Gate of Augusta National Golf Club.',
  url: 'https://chigoecreek.com/v2',
  telephone: '+1-706-922-9958',
  email: 'sdvacationrentalproperties@gmail.com',
  image: 'https://chigoecreek.com/images/estate/hero-featured.jpg',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'PO BOX 2111',
    addressLocality: 'Augusta',
    addressRegion: 'GA',
    postalCode: '30903',
    addressCountry: 'US',
  },
  areaServed: { '@type': 'City', name: 'Augusta', addressRegion: 'GA' },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Saltwater Swimming Pool', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Private Boat Dock', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Outdoor Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gourmet Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gated Entry', value: true },
  ],
  makesOffer: [
    { '@type': 'Offer', name: 'The Estate', url: 'https://chigoecreek.com/v2/estate' },
    { '@type': 'Offer', name: 'Private Lake House', url: 'https://chigoecreek.com/v2/lake-house' },
    { '@type': 'Offer', name: 'Masters Townhomes', url: 'https://chigoecreek.com/v2/townhomes' },
  ],
};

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
      <section data-v2-hero className="relative min-h-[480px] sm:min-h-[600px]">
        <Image
          src="/images/estate/hero-featured.jpg"
          alt="The Estate at golden hour"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,35,22,0.05) 0%, rgba(15,35,22,0.55) 100%)' }} />
        <div className="relative z-10 px-5 sm:px-8 pt-16 sm:pt-20 pb-24 sm:pb-32 text-center max-w-[760px] mx-auto" style={{ color: 'var(--v2-cream)' }}>
          <div className="text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] uppercase opacity-80 mb-4 sm:mb-5">— Augusta · Georgia · Established 2014</div>
          <h1 className="text-[36px] sm:text-[56px] lg:text-[78px] leading-[1.05] sm:leading-none mb-5 sm:mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            An estate. A lake.<br />
            Two townhomes <em style={{ color: 'var(--v2-brass-light)' }}>at the South Gate.</em>
          </h1>
          <p className="text-[14px] sm:text-[15px] opacity-85 max-w-[540px] mx-auto leading-relaxed">
            Four owner-managed properties for Masters week and beyond. Direct booking. No platforms, no fees, no middlemen.
          </p>
        </div>

        {/* Floating availability form — hidden on mobile, lifts above fold on lg+ */}
        <div className="hidden lg:block absolute bottom-0 left-0 right-0 translate-y-1/2 px-10 z-20">
          <AvailabilityForm />
        </div>
      </section>

      {/* Mobile availability form lives below hero, not floating */}
      <div className="lg:hidden px-5 pt-8 pb-4" style={{ background: 'var(--v2-cream)' }}>
        <AvailabilityForm />
      </div>

      {/* PROPERTIES */}
      <section className="px-5 sm:px-8 pt-12 sm:pt-20 lg:pt-[130px] pb-14 sm:pb-20" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8 sm:mb-10 px-2">
            <div>
              <div className="text-[10px] tracking-[0.25em] uppercase mb-2.5 sm:mb-3 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
                — Our Properties
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight sm:leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
                Four <em style={{ color: 'var(--v2-forest)' }}>distinct retreats.</em>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-4">
            {PROPERTIES.map(p => <PropertyCard key={p.href + p.number} data={p} />)}
          </div>
        </div>
      </section>

      <WhyUs />

      {/* HOST EDITORIAL */}
      <section className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8 text-center" style={{ background: 'var(--v2-cream)' }}>
        <div className="text-[10px] tracking-[0.25em] uppercase mb-4 sm:mb-5 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
          — A Note from Lora
        </div>
        <blockquote className="text-[20px] sm:text-[26px] lg:text-[32px] leading-relaxed italic max-w-[820px] mx-auto mb-8 sm:mb-10 font-normal" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}>
          &ldquo;I bought the first property in 2014 to host my own family during Masters week. Then friends asked. Then their friends. Twelve years later, I&apos;m still the only person who answers when you call.&rdquo;
        </blockquote>
        <div className="text-[16px] sm:text-[18px] italic" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-forest)' }}>— Lora</div>
        <div className="text-[10px] sm:text-[11px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>
          Owner &amp; Manager · Chigoe Creek Retreat
        </div>
      </section>

      <ReviewBlock
        title="Returning guests,"
        titleAccent="year after year."
        reviews={[
          { quote: 'Simply the perfect location to stay for the Masters. Lora was responsive and great to work with.', author: 'Steve W.', meta: '2018 Masters' },
          { quote: 'This house was amazing. Within 10 mins of anything you need but so secluded it gives you ultimate privacy.', author: 'Brenda L.', meta: 'Lake House' },
          { quote: "Couldn't imagine a better place to stay during The Masters. Wouldn't stay anywhere else.", author: 'Gary M.', meta: 'Masters Repeat Guest' },
        ]}
      />

      <TrustStrip />

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
    </>
  );
}
