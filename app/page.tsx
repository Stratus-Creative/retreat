import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chigoe Creek Retreat | Luxury Vacation Rentals in Augusta, GA',
  description:
    'Luxury vacation rental properties near Augusta National and Clarks Hill Lake. Private estate with saltwater pool on 20 acres, lakefront home with dock, and Masters-adjacent townhomes. Call Lora at 706-922-9958.',
};

const properties = [
  {
    name: 'The Estate',
    tag: 'Most Popular',
    sqft: '6,270',
    sleeps: 6,
    beds: 4,
    baths: '3.5',
    minStay: '3 nights',
    acres: '20',
    headline: 'Luxury Estate with Saltwater Pool',
    description:
      'A stunning 6,270 sq ft home on 20 private acres featuring a saltwater pool with diving board, private pond with trellis pavilion, gourmet kitchen, game room with billiards and table tennis, and a two-story foyer with winding staircase.',
    highlights: ['Saltwater Pool', 'Private Pond', 'Game Room', 'Gated Entry', '20 Acres', 'Fire Pit Pavilion'],
    href: '/estate',
    gradient: 'linear-gradient(160deg, #0c1a0e 0%, #1a3320 50%, #2d5a3d 100%)',
    icon: '🏡',
    image: '/images/estate/hero-featured.jpg',
    imageAlt: 'The Estate — 6,270 sq ft luxury home on 20 acres in Appling, GA',
  },
  {
    name: 'Private Lake House',
    tag: 'Waterfront',
    sqft: '2,528',
    sleeps: 8,
    beds: 4,
    baths: '2',
    minStay: '2–4 nights',
    acres: '3',
    headline: 'Lakefront Home on Clarks Hill Lake',
    description:
      'A gorgeous 4-bedroom waterfront home on nearly 3 wooded acres with a private boat dock on Clarks Hill Lake. Features an outdoor kitchen on the covered deck, fireplace, gourmet kitchen, claw foot soaking tub, and stunning water views.',
    highlights: ['Private Boat Dock', 'Outdoor Kitchen', 'Lake Views', 'Fireplace', 'Claw Foot Tub', 'Covered Deck'],
    href: '/lake-house',
    gradient: 'linear-gradient(160deg, #0c1520 0%, #1a2a3f 50%, #2d4a6a 100%)',
    icon: '🚤',
    image: '/images/lake-house/hero-featured.jpg',
    imageAlt: 'Private Lake House with dock on Clarks Hill Lake near Augusta, GA',
  },
  {
    name: 'Masters Townhomes',
    tag: 'Steps to the South Gate',
    sqft: '1,100',
    sleeps: '2–4',
    beds: '1 or 2',
    baths: '1.5',
    minStay: '3–5 nights',
    acres: null,
    headline: 'Walk to Augusta National',
    description:
      'Two professionally decorated townhomes in a gated community just steps from the South Gate of Augusta National Golf Club. Perfect for Masters week, IronMan, or any Augusta event. No traffic, no parking stress — just walk out the door.',
    highlights: ['Steps to South Gate', 'Gated Community', 'Parking Included', 'Washer/Dryer', 'Gas BBQ Grill', 'Private Patio'],
    href: '/townhomes',
    gradient: 'linear-gradient(160deg, #1a1a0c 0%, #33320a 50%, #5a5a1a 100%)',
    icon: '⛳',
    image: '/images/townhomes/hero-featured-1.jpg',
    imageAlt: 'Masters Townhomes — steps from Augusta National South Gate',
  },
];

const reviews = [
  {
    quote: 'Incredible piece of property with every amenity. We had a fantastic stay for The Masters tournament. We grilled by the pool, swam in the pool and even had drinks on the dock of the pond. Absolutely beautiful.',
    name: 'Matthew J.',
    property: 'The Estate',
    stars: 5,
  },
  {
    quote: 'Absolutely beautiful and so private. The pool was perfect, the pond was great to sit and watch the sun set. The beds were comfortable. Kitchen fully stocked. We will definitely be back.',
    name: 'Andrea H.',
    property: 'The Estate',
    stars: 5,
  },
  {
    quote: 'This house was amazing. We spent every morning and night on the amazing deck. Within 10 mins of anything you need but so secluded it gives you ultimate privacy. The property manager Lora was outstanding.',
    name: 'Brenda L.',
    property: 'Lake House',
    stars: 5,
  },
  {
    quote: 'Simply the perfect location to stay for the Masters. My son and I stayed there for the 2018 Masters. Just a short walk to the South Gate, so you can avoid Masters traffic and parking.',
    name: 'Steve W.',
    property: 'Masters Townhome',
    stars: 5,
  },
];

const events = [
  'The Masters Golf Tournament',
  'IronMan Augusta',
  'Arts in the Heart Festival',
  'Westobou Festival',
  'Drive, Chip & Putt',
  "Women's Amateur Golf Tournament",
  'Nike Youth Basketball',
  'Corporate Retreats',
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #0c1a0e 0%, #1a3320 40%, #2d5a3d 100%)' }} />
        {/* Decorative blobs — clipped to avoid horizontal overflow on mobile */}
        <div className="absolute top-0 right-0 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full opacity-10 overflow-hidden" style={{ background: 'radial-gradient(circle, #c8923a, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #4a7856, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28 sm:py-32 lg:py-40 w-full">
          <div className="max-w-3xl">
            <div className="section-label mb-5 sm:mb-6" style={{ color: '#c8923a' }}>
              Augusta, Georgia · Since 2008
            </div>
            {/* Scale: 40px → 48px → 60px → 72px across breakpoints */}
            <h1 className="serif text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-5 sm:mb-6">
              Luxury. Privacy.<br />
              <span style={{ color: '#c8923a' }}>Unforgettable.</span>
            </h1>
            <p className="text-base sm:text-xl text-white/70 max-w-2xl leading-relaxed mb-7 sm:mb-8">
              Your alternative to extended stay accommodations. Private estates, lakefront homes, and Masters-adjacent townhomes — all near Augusta National and Clarks Hill Lake.
            </p>
            {/* CTA pair — full-width stacked on mobile, side-by-side from sm */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12">
              <Link href="/contact" className="btn-primary text-base py-4 px-8 w-full sm:w-auto justify-center">
                Check Availability
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="tel:7069229958" className="btn-white text-base py-4 px-8 w-full sm:w-auto justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call 706-922-9958
              </a>
            </div>

            {/* Quick stats — 2 cols on mobile to prevent "Years Hosting" truncation */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              {[
                { n: '4', l: 'Properties' },
                { n: '20', l: 'Private Acres' },
                { n: '20+', l: 'Years Hosting' },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="serif text-2xl sm:text-3xl font-bold" style={{ color: '#c8923a' }}>{s.n}</div>
                  <div className="text-xs text-white/50 mt-1 tracking-wide">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L60 70C120 60 240 40 360 33C480 27 600 33 720 40C840 47 960 53 1080 50C1200 47 1320 33 1380 27L1440 20V80H0Z" fill="#fefcf8"/>
          </svg>
        </div>
      </section>

      {/* Properties */}
      <section id="properties" className="py-16 md:py-24" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="section-label mb-4">Our Properties</div>
            <h2 className="serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--forest-dark)' }}>
              Choose Your Perfect Retreat
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-light)' }}>
              Each property is privately owned, meticulously maintained, and managed by our dedicated property manager, Lora.
            </p>
          </div>

          {/* Cards stack on mobile, 3 cols from lg */}
          <div className="grid lg:grid-cols-3 gap-8">
            {properties.map((p) => (
              <article key={p.name} className="property-card flex flex-col">
                {/* Card hero */}
                <div className="relative h-56 overflow-hidden" style={{ background: p.gradient }}>
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                    priority={p.name === 'The Estate'}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)' }} />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full" style={{ background: '#c8923a', color: 'white' }}>
                      {p.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 text-right">
                    <div className="text-white font-bold text-sm drop-shadow">{p.sqft} sq ft</div>
                    <div className="text-white/80 text-xs drop-shadow">Sleeps {p.sleeps}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="serif text-xl font-bold mb-1" style={{ color: 'var(--forest-dark)' }}>{p.name}</h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#c8923a' }}>{p.headline}</p>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-mid)' }}>{p.description}</p>

                  {/* Quick specs */}
                  <div className="grid grid-cols-3 gap-3 mb-4 py-3 border-y" style={{ borderColor: 'var(--cream)' }}>
                    <div className="text-center">
                      <div className="text-sm font-bold" style={{ color: 'var(--forest-dark)' }}>{p.beds}</div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>Beds</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold" style={{ color: 'var(--forest-dark)' }}>{p.baths}</div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>Baths</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold leading-tight" style={{ color: 'var(--forest-dark)' }}>{p.minStay}</div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>Min Stay</div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.highlights.map((h) => (
                      <span key={h} className="amenity-badge text-xs">{h}</span>
                    ))}
                  </div>

                  {/* Full-width button on mobile */}
                  <Link href={p.href} className="btn-primary text-sm mt-auto w-full">
                    View Property
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Events banner */}
      <section className="py-12 md:py-16" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <div className="section-label mb-4">Perfect For</div>
            <h2 className="serif text-2xl md:text-3xl font-bold" style={{ color: 'var(--forest-dark)' }}>
              Augusta's Premier Events
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {events.map((e) => (
              <span key={e} className="px-4 py-2 rounded-full text-sm font-medium border-2" style={{ borderColor: 'var(--forest-light)', color: 'var(--forest-dark)', background: 'white' }}>
                {e}
              </span>
            ))}
          </div>
          <p className="text-center text-sm mt-6 md:mt-8 max-w-xl mx-auto" style={{ color: 'var(--text-light)' }}>
            Only 20–25 minutes from Augusta National. Just 10–15 minutes from Evans restaurants and shopping.
          </p>
        </div>
      </section>

      {/* Why Choose CCR */}
      <section className="py-16 md:py-24" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="section-label mb-4">Why Choose Us</div>
              <h2 className="serif text-3xl md:text-4xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>
                A Superior Alternative to Hotels
              </h2>
              <p className="text-base md:text-lg leading-relaxed mb-7 md:mb-8" style={{ color: 'var(--text-mid)' }}>
                Chigoe Creek Retreat offers what no hotel can — complete privacy, luxury amenities, and a genuine home-away-from-home experience in Augusta's most sought-after settings.
              </p>
              <ul className="space-y-5">
                {[
                  { icon: '🏊', title: 'Private Luxury Amenities', desc: 'Saltwater pool, private pond, boat dock, outdoor kitchen — all for your group exclusively.' },
                  { icon: '🔒', title: 'Complete Privacy', desc: 'Gated entrances, secluded acreage, and no shared walls with strangers.' },
                  { icon: '👩', title: 'Dedicated Property Manager', desc: 'Lora personally manages every stay to ensure your experience exceeds expectations.' },
                  { icon: '⛳', title: 'Prime Augusta Location', desc: '20–25 minutes from Augusta National. Steps from the Masters South Gate for townhomes.' },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <div className="font-semibold mb-1" style={{ color: 'var(--forest-dark)' }}>{item.title}</div>
                      <div className="text-sm leading-relaxed" style={{ color: 'var(--text-light)' }}>{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '6,270', l: 'Sq ft Estate' },
                { n: '20', l: 'Private Acres' },
                { n: '8', l: 'Max Guests (Lake House)' },
                { n: '5★', l: 'Guest Reviews' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl p-6 md:p-8 text-center" style={{ background: 'var(--cream)' }}>
                  <div className="serif text-3xl md:text-4xl font-bold mb-2" style={{ color: '#c8923a' }}>{s.n}</div>
                  <div className="text-sm" style={{ color: 'var(--text-mid)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews — stacks to 1 col on mobile, 2 col from md */}
      <section className="py-16 md:py-24" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <div className="section-label mb-4">Guest Reviews</div>
            <h2 className="serif text-3xl md:text-4xl font-bold" style={{ color: 'var(--forest-dark)' }}>
              What Our Guests Say
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <blockquote key={r.name} className="review-card">
                <div className="flex mb-3">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <svg key={i} className="w-4 h-4" style={{ color: '#c8923a' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4 italic" style={{ color: 'var(--text-mid)' }}>"{r.quote}"</p>
                <footer>
                  <div className="font-semibold text-sm" style={{ color: 'var(--forest-dark)' }}>— {r.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>{r.property}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ background: '#1a3320' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="serif text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Book Your Stay?
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-7 md:mb-8">
            Contact Lora today for availability, pricing, and to reserve your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-base py-4 px-8 w-full sm:w-auto justify-center">
              Check Availability
            </Link>
            <a href="tel:7069229958" className="btn-white text-base py-4 px-8 w-full sm:w-auto justify-center">
              Call 706-922-9958
            </a>
          </div>
        </div>
      </section>

      {/* FAQ — details/summary fully tappable, readable on mobile */}
      <section className="py-16 md:py-24" style={{ background: 'var(--cream)' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12">
            <div className="section-label mb-4">Common Questions</div>
            <h2 className="serif text-2xl md:text-3xl font-bold" style={{ color: 'var(--forest-dark)' }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4 md:space-y-6">
            {[
              {
                q: 'How far is Chigoe Creek Retreat from Augusta National Golf Club?',
                a: 'The estate and lake house are approximately 20–25 minutes from Augusta National Golf Club. Our Masters townhomes are located steps from the South Gate of Augusta National, making them ideal for walking to the tournament without dealing with traffic or parking.',
              },
              {
                q: 'What is the minimum stay at Chigoe Creek Retreat?',
                a: 'The main estate requires a minimum stay of 3 nights. The private lake house requires 2–4 nights minimum. The Masters townhomes require 3–5 nights minimum. Masters week rates and availability are different — contact us early as these properties book out quickly.',
              },
              {
                q: 'How many guests can the estate accommodate?',
                a: 'The main estate accommodates up to 6 overnight guests in 4 bedrooms. The lake house sleeps up to 8 guests in 4 bedrooms. The 1BR townhome sleeps 2, and the 2BR townhome sleeps up to 4 guests.',
              },
              {
                q: 'Are gatherings and events allowed at the estate?',
                a: 'No gatherings or events of any kind are permitted at the main estate. The maximum number of guests is 6 and they must be pre-approved prior to arrival. This policy ensures the privacy and peaceful environment our guests expect.',
              },
              {
                q: 'Is Chigoe Creek Retreat suitable for children?',
                a: 'In the interest of their safety, the main estate is not suitable for young children due to the pool and pond. Infants and older teens may be considered on a case-by-case basis. The lake house and townhomes may have different policies — contact Lora for details.',
              },
              {
                q: 'How do I book a property at Chigoe Creek Retreat?',
                a: 'Contact our property manager, Lora, directly at 706-922-9958 or email sdvacationrentalproperties@gmail.com. You can also use the contact form on our website. We accept a limited number of guests each year so availability is limited.',
              },
              {
                q: 'Where exactly is the estate located?',
                a: 'The estate is on Eubank Drive in Appling, Georgia, about 2 miles from Lake Thurmond (Clarks Hill Lake). Take Washington Road to Pollards Corner, continue 3 miles straight, then turn left at Eubank Drive (the second left after Keg Creek Bridge). The gated entrance is 1 mile down on the right.',
              },
            ].map((faq) => (
              <details key={faq.q} className="rounded-xl cursor-pointer group" style={{ background: 'white' }}>
                {/* summary min-h ensures 44px touch target */}
                <summary className="font-semibold text-base list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 min-h-[56px]" style={{ color: 'var(--forest-dark)' }}>
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-5 md:px-6 pb-5 md:pb-6 text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ structured data for AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How far is Chigoe Creek Retreat from Augusta National Golf Club?', acceptedAnswer: { '@type': 'Answer', text: 'The estate and lake house are approximately 20–25 minutes from Augusta National Golf Club. The Masters townhomes are steps from the South Gate of Augusta National.' } },
              { '@type': 'Question', name: 'What is the minimum stay at Chigoe Creek Retreat?', acceptedAnswer: { '@type': 'Answer', text: 'The main estate requires a minimum of 3 nights. The lake house requires 2–4 nights. The Masters townhomes require 3–5 nights.' } },
              { '@type': 'Question', name: 'How many guests can the estate accommodate?', acceptedAnswer: { '@type': 'Answer', text: 'The main estate sleeps up to 6 guests in 4 bedrooms. The lake house sleeps up to 8. The 1BR townhome sleeps 2 and the 2BR sleeps 4.' } },
              { '@type': 'Question', name: 'How do I book a property at Chigoe Creek Retreat?', acceptedAnswer: { '@type': 'Answer', text: 'Contact property manager Lora at 706-922-9958 or sdvacationrentalproperties@gmail.com.' } },
            ],
          }),
        }}
      />
    </>
  );
}
