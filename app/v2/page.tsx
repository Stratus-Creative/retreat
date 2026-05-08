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
          &ldquo;I bought the first property in 2014 to host my own family during Masters week. Then friends asked. Then their friends. Twelve years later, I&apos;m still the only person who answers when you call.&rdquo;
        </blockquote>
        <div className="text-[18px] italic" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-forest)' }}>— Lora</div>
        <div className="text-[11px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>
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
    </>
  );
}
