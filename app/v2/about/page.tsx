import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';
import { PropertyCard, type PropertyCardData } from '../_components/PropertyCard';
import { TrustStrip } from '../_components/TrustStrip';

export const metadata: Metadata = {
  title: 'About Lora — Owner & Manager',
  description:
    'The story of Lora and the four properties at Chigoe Creek Retreat. Owner-managed since 2014, near Augusta National Golf Club.',
  alternates: { canonical: 'https://chigoecreek.com/v2/about' },
  openGraph: {
    images: [{ url: '/images/shared/welcome.jpg', width: 1920, height: 1080, alt: 'Welcome to Chigoe Creek Retreat' }],
  },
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
      <section data-v2-hero className="relative min-h-[360px] sm:min-h-[480px]">
        <Image src="/images/shared/welcome.jpg" alt="Welcome to Chigoe Creek Retreat" fill sizes="100vw" priority className="object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,35,22,0.1) 0%, rgba(15,35,22,0.65) 100%)' }} />
        <div className="relative z-10 px-5 sm:px-8 py-20 sm:py-32 text-center max-w-[760px] mx-auto" style={{ color: 'var(--v2-cream)' }}>
          <div className="text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] uppercase opacity-80 mb-4 sm:mb-5">— About</div>
          <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] leading-tight sm:leading-none mb-5 sm:mb-6 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            An owner-managed retreat,<br />
            <em style={{ color: 'var(--v2-brass-light)' }}>since 2014.</em>
          </h1>
        </div>
      </section>

      {/* LETTER FROM LORA */}
      <section className="py-20 sm:py-32 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        <div className="max-w-[760px] mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold text-center" style={{ color: 'var(--v2-ink-light)' }}>— A Letter from Lora</div>
          <div className="space-y-6 text-[17px] leading-relaxed" style={{ color: 'var(--v2-ink-mid)', fontFamily: 'var(--v2-font-display)' }}>
            <p>I bought the first townhome in 2014, just before that year&apos;s Masters. My family had outgrown hotel rooms, and the gated community a few minutes from Augusta National&apos;s South Gate caught my eye. We hosted ourselves that first week.</p>
            <p>The next year, friends asked if they could rent it. Then their friends. By 2017 I had two units in the same gated community.</p>
            <p>The Estate came in 2019 — six bedrooms on a wooded six-acre lot, the kind of place a family of twelve could actually fit. The Lake House came in 2022, on Clarks Hill, with the private dock and three secluded acres I&apos;d been daydreaming about.</p>
            <p>Twelve years, four properties, no platforms. I still answer when you call.</p>
          </div>
          <div className="text-center mt-10">
            <div className="text-[20px] italic" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-forest)' }}>— Lora</div>
            <div className="text-[11px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>Owner &amp; Manager</div>
          </div>
        </div>
      </section>

      {/* PROPERTIES GRID */}
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream-warm)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-[10px] tracking-[0.25em] uppercase mb-3 font-semibold text-center" style={{ color: 'var(--v2-ink-light)' }}>— The Four Properties</div>
          <h2 className="text-3xl sm:text-4xl mb-10 text-center font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
            Four <em style={{ color: 'var(--v2-forest)' }}>distinct retreats.</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROPERTIES.map(p => <PropertyCard key={p.href + p.number} data={p} />)}
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* CTA */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 text-center" style={{ background: 'var(--v2-cream)' }}>
        <h2 className="text-3xl sm:text-4xl mb-5 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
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
