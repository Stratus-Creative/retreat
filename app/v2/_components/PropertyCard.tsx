import Image from 'next/image';
import Link from 'next/link';

export type PropertyCardData = {
  href: string;
  number: string;          // "01"
  badge?: string;          // "Flagship" / "Masters"
  name: string;            // "The Estate"
  nameAccent?: string;     // italic accent — defaults to last word of name
  description: string;
  beds: string;
  baths: string;
  sleeps: string;
  priceLine: string;       // "From $1,200/n" or "POA"
  image: string;           // /images/...
  imageAlt: string;
};

export function PropertyCard({ data }: { data: PropertyCardData }) {
  return (
    <Link href={data.href} className="block group no-underline" style={{ color: 'inherit' }} data-v2-card>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(15,35,22,0.45) 100%)' }} />
        {data.badge && (
          <div
            className="absolute top-3.5 left-3.5 px-2.5 py-1 text-[9px] font-bold tracking-[0.15em] uppercase z-[2]"
            style={{ background: 'var(--v2-cream)', color: 'var(--v2-ink)' }}
          >
            {data.badge}
          </div>
        )}
      </div>
      <div className="pt-4 pl-1">
        <div className="flex justify-between items-baseline mb-1.5 text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>
          <span>— No. {data.number}</span>
          <span>{data.priceLine}</span>
        </div>
        <h3 className="text-[22px] mb-2 leading-tight font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          {data.name}
        </h3>
        <p className="text-xs leading-relaxed mb-3 min-h-[36px]" style={{ color: 'var(--v2-ink-mid)' }}>
          {data.description}
        </p>
        <div
          className="flex justify-between pt-3 text-[10px] tracking-[0.12em] uppercase"
          style={{ borderTop: '1px solid var(--v2-line)', color: 'var(--v2-ink-light)' }}
        >
          <span><strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.beds}</strong> Bd</span>
          <span><strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.baths}</strong> Ba</span>
          <span>Sleeps <strong style={{ color: 'var(--v2-ink)', fontSize: '12px' }}>{data.sleeps}</strong></span>
        </div>
      </div>
    </Link>
  );
}
