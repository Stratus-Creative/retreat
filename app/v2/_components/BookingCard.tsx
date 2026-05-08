'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  propertySlug: 'estate' | 'lake-house' | 'townhome-1br' | 'townhome-2br';
  priceLine: string;          // "$1,200"
  pricePer: string;           // "/ night"
  priceMeta: string;          // "Masters week from $POA · 3-night minimum"
};

export function BookingCard({ propertySlug, priceLine, pricePer, priceMeta }: Props) {
  const router = useRouter();
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ property: propertySlug, guests });
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    router.push(`/v2/contact?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-7 lg:sticky lg:top-6"
      style={{ background: 'var(--v2-cream)', border: '1px solid var(--v2-ink)', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-baseline gap-2 pb-4 mb-4" style={{ borderBottom: '1px solid var(--v2-line)' }}>
        <div>
          <div>
            <span className="text-[34px] font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>{priceLine}</span>
            <span className="text-xs tracking-[0.12em] uppercase ml-1" style={{ color: 'var(--v2-ink-light)' }}>{pricePer}</span>
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--v2-ink-light)' }}>{priceMeta}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px mb-3.5" style={{ background: 'var(--v2-line)', border: '1px solid var(--v2-line)' }}>
        <label className="p-3" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Check-in</div>
          <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} className="text-base w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
        <label className="p-3" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Check-out</div>
          <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} className="text-base w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
        <label className="p-3 col-span-2" style={{ background: 'var(--v2-cream)' }}>
          <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink-light)' }}>Guests</div>
          <input type="number" min={1} max={12} value={guests} onChange={e => setGuests(e.target.value)} className="text-base w-full bg-transparent outline-none mt-0.5" style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }} />
        </label>
      </div>

      <button
        type="submit"
        className="block w-full py-3.5 text-[11px] tracking-[0.18em] uppercase font-bold text-center mt-1.5"
        style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
      >
        Check Availability →
      </button>

      <div className="text-center text-[11px] mt-3.5" style={{ color: 'var(--v2-ink-light)' }}>
        Or call directly · <a href="tel:7069229958" style={{ fontFamily: 'var(--v2-font-display)', fontSize: '14px', color: 'var(--v2-ink)' }}>706.922.9958</a>
      </div>
    </form>
  );
}
