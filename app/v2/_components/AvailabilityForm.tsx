'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PROPERTY_OPTIONS = [
  { value: '', label: 'All four properties' },
  { value: 'estate', label: 'The Estate' },
  { value: 'lake-house', label: 'The Lake House' },
  { value: 'townhome-2br', label: '2BR Townhome' },
  { value: 'townhome-1br', label: '1BR Townhome' },
];

export function AvailabilityForm() {
  const router = useRouter();
  const [property, setProperty] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (property) params.set('property', property);
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    if (guests) params.set('guests', guests);
    router.push(`/v2/contact${params.toString() ? '?' + params.toString() : ''}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr_200px] border w-full max-w-[980px] mx-auto"
      style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)', boxShadow: '0 18px 48px rgba(0,0,0,0.18)' }}
    >
      <label className="p-5 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Property</div>
        <select
          value={property}
          onChange={e => setProperty(e.target.value)}
          className="text-base w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        >
          {PROPERTY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>

      <label className="p-5 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Check-in</div>
        <input
          type="date"
          value={checkin}
          onChange={e => setCheckin(e.target.value)}
          className="text-base w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <label className="p-5 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Check-out</div>
        <input
          type="date"
          value={checkout}
          onChange={e => setCheckout(e.target.value)}
          className="text-base w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <label className="p-5 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--v2-line)' }}>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: 'var(--v2-ink-light)' }}>Guests</div>
        <input
          type="number"
          min={1}
          max={12}
          value={guests}
          onChange={e => setGuests(e.target.value)}
          className="text-base w-full bg-transparent outline-none"
          style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-ink)' }}
        />
      </label>

      <button
        type="submit"
        className="text-[11px] tracking-[0.15em] uppercase font-bold flex items-center justify-center gap-2 py-4"
        style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
      >
        Check Availability →
      </button>
    </form>
  );
}
