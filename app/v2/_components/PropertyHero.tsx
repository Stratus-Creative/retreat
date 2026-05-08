import Image from 'next/image';

export type GalleryImage = { src: string; alt: string };

type Props = {
  images: [GalleryImage, GalleryImage, GalleryImage, GalleryImage, GalleryImage];
  totalCount: number;
};

export function PropertyHero({ images, totalCount }: Props) {
  return (
    <section className="px-3 sm:px-8 pt-3 sm:pt-6 pb-2" style={{ background: 'var(--v2-cream)' }}>
      {/* Mobile: hero photo only, stacked thumb strip below */}
      <div className="sm:hidden">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={images[0].src} alt={images[0].alt} fill sizes="100vw" className="object-cover" priority />
          <div
            className="absolute bottom-3 right-3 px-3 py-2 text-[10px] tracking-[0.15em] uppercase font-semibold"
            style={{ background: 'rgba(253,250,243,0.95)', color: 'var(--v2-ink)' }}
          >
            View all {totalCount} photos →
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1.5 mt-1.5">
          {images.slice(1).map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden">
              <Image src={img.src} alt={img.alt} fill sizes="25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: 1 large + 4 small grid */}
      <div className="hidden sm:grid grid-cols-3 grid-rows-2 gap-1.5 h-[360px] lg:h-[446px] relative">
        <div className="row-span-2 relative overflow-hidden">
          <Image src={images[0].src} alt={images[0].alt} fill sizes="(max-width: 1024px) 50vw, 50vw" className="object-cover" priority />
        </div>
        {images.slice(1).map((img, i) => (
          <div key={i} className="relative overflow-hidden">
            <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 25vw, 25vw" className="object-cover" />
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
