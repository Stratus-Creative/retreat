import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The Estate — Private 6,270 Sq Ft Luxury Home with Saltwater Pool',
  description:
    'Chigoe Creek Retreat\'s flagship estate: 6,270 sq ft on 20 private acres with a saltwater pool, private pond, game room, gourmet kitchen, and gated entry near Augusta, GA. Sleeps 6. Call 706-922-9958.',
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'VacationRental',
  name: 'Chigoe Creek Retreat — The Estate',
  description:
    'Luxurious 6,270 sq ft estate on 20 private acres featuring a saltwater pool, private pond, gourmet kitchen, game room, two-story foyer, and gated entry in Appling, GA near Augusta.',
  url: 'https://chigoecreek.com/estate',
  telephone: '+1-706-922-9958',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Eubank Drive',
    addressLocality: 'Appling',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
  numberOfRooms: 4,
  floorSize: { '@type': 'QuantitativeValue', value: 6270, unitCode: 'FTK' },
  petsAllowed: false,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Saltwater Pool with Diving Board', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Private Pond with Trellis Pavilion', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gated Entry', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Game Room (Billiards, Table Tennis)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gourmet Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Fire Pit Pavilion', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Fruit Orchard', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Covered Balconies', value: true },
  ],
};

const rooms = [
  { name: 'Master Suite (First Floor)', desc: 'King bed with panoramic view of the pool and private pond. Ensuite bathroom. First-floor access for easy entry.' },
  { name: 'Regency Suite (Second Floor)', desc: 'Two queen beds and a day bed. Private outdoor balcony overlooking the estate grounds.' },
  { name: 'King Suite (Second Floor)', desc: 'Giant king-size bed and pull-out sofa. Opens to the covered balcony — perfect for morning coffee.' },
  { name: 'Garden Room (Second Floor)', desc: 'Queen bed with large window offering a beautiful view of the front of the estate and fountain.' },
];

const firstFloor = ['Master bedroom with ensuite bath', 'Cherry-paneled wood library', 'Sun room / garden room', 'Great room with soaring ceilings', 'Fully stocked gourmet kitchen', 'Dining room', 'Two-story foyer with winding staircase'];
const secondFloor = ['Three additional bedroom suites', 'Game room (billiards, table tennis, 2 TVs, board games)', 'Covered balconies on two suites', 'Overlooks pool and grounds'];
const outdoor = ['Saltwater pool with diving board', 'Poolside tables and umbrellas', 'Trellis pavilion at private pond', 'Fire pit with stereo sound system', 'Fruit orchard along driveway', 'Beautiful landscaping on 20 acres'];

export default function EstatePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[70vh] min-h-[440px] sm:min-h-[520px] flex items-end overflow-hidden">
        <Image
          src="/images/estate/exterior-front.jpg"
          alt="The Estate — 6,270 sq ft luxury home on 20 private acres in Appling, Georgia"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,20,10,0.88) 0%, rgba(8,20,10,0.5) 50%, rgba(8,20,10,0.2) 100%)' }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-10 sm:pb-16">
          <div className="inline-block mb-3 sm:mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: '#c8923a', color: 'white' }}>
            Flagship Property
          </div>
          <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4">The Estate</h1>
          <p className="text-base sm:text-xl text-white/70 max-w-xl">
            6,270 sq ft of luxury on 20 private acres. Saltwater pool, private pond, and complete seclusion near Augusta, GA.
          </p>
        </div>
      </section>

      {/* Quick specs bar — 2 cols on mobile, 3 from sm, 6 from md */}
      <div className="py-5 sm:py-6 border-b" style={{ background: 'var(--forest-dark)', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 text-center">
            {[
              { n: '6,270', l: 'Sq Ft' },
              { n: '20', l: 'Acres' },
              { n: '6', l: 'Sleeps' },
              { n: '4', l: 'Bedrooms' },
              { n: '3.5', l: 'Bathrooms' },
              { n: '3 nights', l: 'Min Stay' },
            ].map((s) => (
              <div key={s.l} className="py-2">
                <div className="serif font-bold text-lg sm:text-xl" style={{ color: '#c8923a' }}>{s.n}</div>
                <div className="text-xs text-white/50 mt-0.5 leading-tight">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="py-14 md:py-20" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="section-label mb-4">The Property</div>
            <h2 className="serif text-3xl md:text-4xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>
              20 Acres of Private Luxury
            </h2>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              <p>
                The house sits on Eubank Drive, a winding country road that curves at just the right moment to reveal this 6,300 square foot home nestled upon 20 acres. After entering the gate, you drive past a fruit orchard and beautiful landscaping. The further you drive toward the house, the quieter the atmosphere becomes — only the sounds of crickets and critters in the natural surroundings.
              </p>
              <p>
                Upon entering the home, guests are welcomed into a wide open floor plan featuring a two-story foyer with a winding staircase and beautiful antique furniture. The first floor features a cherry-paneled wood library, sun room, great room, and the master bedroom with a king-size bed overlooking the pool and private pond.
              </p>
              <p>
                On the second floor, three additional bedroom suites each have their own unique name and personality. Two of the suites open directly to covered balconies — perfect for reading a book, taking a nap, or enjoying your morning coffee. The second floor also houses the game room with billiards, table tennis, two wall-mounted TVs, and assorted board games.
              </p>
              <p>
                The back half of the estate is the ideal setting for relaxation. The saltwater pool features a diving board, poolside tables, and umbrellas. A beautiful walk leads down to the trellis at the private pond — one of the most peaceful settings you will find anywhere.
              </p>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            {/* Rooms */}
            <div>
              <h3 className="serif text-xl md:text-2xl font-bold mb-4" style={{ color: 'var(--forest-dark)' }}>Bedroom Suites</h3>
              <div className="space-y-4">
                {rooms.map((r) => (
                  <div key={r.name} className="p-4 rounded-xl border-l-4" style={{ background: 'var(--cream)', borderColor: '#c8923a' }}>
                    <div className="font-semibold mb-1" style={{ color: 'var(--forest-dark)' }}>{r.name}</div>
                    <div className="text-sm" style={{ color: 'var(--text-mid)' }}>{r.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Important note */}
            <div className="p-4 sm:p-5 rounded-xl border" style={{ background: '#fffbf0', borderColor: '#c8923a' }}>
              <div className="flex gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text-dark)' }}>Guest Policy</div>
                  <p className="text-sm" style={{ color: 'var(--text-mid)' }}>
                    Maximum 6 guests — all must be pre-approved. No gatherings or events of any kind. Due to the pool and pond, this property is not suitable for young children. Infants and older teens considered on a case-by-case basis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-14 md:py-20" style={{ background: 'var(--forest-dark)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="serif text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10 text-white">Photo Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
            {[
              { src: '/images/estate/pool.jpg', alt: 'Saltwater pool with diving board' },
              { src: '/images/estate/pond-trellis.jpg', alt: 'Private pond with trellis pavilion' },
              { src: '/images/estate/landscaping-fountain.jpg', alt: 'Lush landscaping with circular drive fountain' },
              { src: '/images/estate/outdoor-deck.jpg', alt: 'Private deck overlooking the grounds' },
              { src: '/images/estate/foyer.jpg', alt: 'Two-story foyer with winding staircase' },
              { src: '/images/estate/dining-room.jpg', alt: 'Formal dining room' },
              { src: '/images/estate/kitchen-granite.jpg', alt: 'Gourmet kitchen with granite and stainless steel appliances' },
              { src: '/images/estate/master-bedroom.jpg', alt: 'Master bedroom suite with pool view' },
              { src: '/images/estate/master-bath-shower.jpg', alt: 'Master bath with claw foot soaking tub' },
              { src: '/images/estate/master-bath-vanity.jpg', alt: 'Master bath vanity' },
              { src: '/images/estate/library.jpg', alt: 'Cherry-paneled wood library' },
              { src: '/images/estate/game-room.jpg', alt: 'Game room with billiards' },
              { src: '/images/estate/outdoor-rocking-chairs.jpg', alt: 'Rocking chairs on the deck' },
              { src: '/images/estate/dinette-backyard.jpg', alt: 'Dinette overlooking the backyard' },
              { src: '/images/estate/kitchen.jpg', alt: 'Kitchen with breakfast bar' },
              { src: '/images/estate/exterior-front.jpg', alt: 'Estate exterior — front view' },
            ].map((photo) => (
              <div key={photo.src} className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-14 md:py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="serif text-2xl md:text-3xl font-bold text-center mb-10 md:mb-12" style={{ color: 'var(--forest-dark)' }}>Full Amenities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'First Floor', icon: '🏠', items: firstFloor },
              { title: 'Second Floor', icon: '🛏', items: secondFloor },
              { title: 'Outdoor', icon: '🌿', items: outdoor },
            ].map((section) => (
              <div key={section.title}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h3 className="font-bold text-lg" style={{ color: 'var(--forest-dark)' }}>{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-mid)' }}>
                      <svg className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#c8923a' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-14 md:py-20" style={{ background: 'white' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="section-label mb-4">Location</div>
          <h2 className="serif text-2xl md:text-3xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>
            Close to Everything, Far from the Noise
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
            {[
              { place: 'Augusta National', dist: '20–25 min' },
              { place: 'Downtown Augusta', dist: '20–25 min' },
              { place: 'Evans Dining & Shopping', dist: '10–15 min' },
              { place: 'Clarks Hill Lake', dist: '2 miles' },
              { place: 'FATZ Bike Trails', dist: 'Nearby' },
              { place: 'Appling, GA', dist: 'Located In' },
            ].map((loc) => (
              <div key={loc.place} className="p-3 sm:p-4 rounded-xl" style={{ background: 'var(--cream)' }}>
                <div className="font-semibold text-sm mb-1" style={{ color: 'var(--forest-dark)' }}>{loc.place}</div>
                <div className="text-xs" style={{ color: '#c8923a', fontWeight: 700 }}>{loc.dist}</div>
              </div>
            ))}
          </div>
          <div className="text-sm p-4 sm:p-5 rounded-xl text-left max-w-xl mx-auto" style={{ background: 'var(--cream)', color: 'var(--text-mid)' }}>
            <strong className="block mb-1" style={{ color: 'var(--forest-dark)' }}>Directions:</strong>
            Take Washington Road to Pollards Corner. Continue straight for 3 miles. Eubank Drive is the second left after crossing Keg Creek Bridge. Go 1 mile down Eubank Drive — look for the large green steel gated entrance on the right.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16" style={{ background: '#1a3320' }}>
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="serif text-2xl md:text-3xl font-bold text-white mb-4">Book The Estate</h2>
          <p className="text-white/70 mb-6 md:mb-8">Limited availability — we only make this home available to a select few each year. Contact Lora today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact?property=estate" className="btn-primary w-full sm:w-auto justify-center">Check Availability</Link>
            <a href="tel:7069229958" className="btn-white w-full sm:w-auto justify-center">Call 706-922-9958</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
    </>
  );
}
