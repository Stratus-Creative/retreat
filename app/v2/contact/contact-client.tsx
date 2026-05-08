'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { DayPicker, type DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import {
  PROPERTY_MAP,
  PROPERTIES,
  fmtDate,
  validateEmail,
  validatePhone,
  isCompleteRange,
} from '@/lib/availability-request';

export default function ContactClient() {
  const searchParams = useSearchParams();
  const prefilledProperty = PROPERTY_MAP[searchParams.get('property') ?? ''] ?? '';
  const prefilledGuests = searchParams.get('guests') ?? '';

  // Pre-fill date range from query params
  const initialRange: DateRange | undefined = (() => {
    const ci = searchParams.get('checkin');
    const co = searchParams.get('checkout');
    if (!ci || !co) return undefined;
    const from = new Date(ci);
    const to = new Date(co);
    if (isNaN(from.getTime()) || isNaN(to.getTime())) return undefined;
    return { from, to };
  })();

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    property: prefilledProperty,
    dates: initialRange?.from && initialRange?.to ? `${fmtDate(initialRange.from)} – ${fmtDate(initialRange.to)}` : '',
    guests: prefilledGuests,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ email: '', phone: '' });
  const [touched, setTouched] = useState({ email: false, phone: false });

  const [dateRange, setDateRange] = useState<DateRange | undefined>(initialRange);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const calendarInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showCalendar) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) setShowCalendar(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showCalendar]);

  useEffect(() => {
    if (!showCalendar || !calendarInnerRef.current) return;
    const months = calendarInnerRef.current.querySelector('.rdp-months') as HTMLElement | null;
    if (months) {
      months.style.flexWrap = 'nowrap';
      months.style.gap = '1.25rem';
    }
  }, [showCalendar]);

  const handleRangeSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    if (isCompleteRange(range)) {
      setFormData(p => ({ ...p, dates: `${fmtDate(range.from)} – ${fmtDate(range.to)}` }));
      setTimeout(() => setShowCalendar(false), 250);
    } else {
      setFormData(p => ({ ...p, dates: '' }));
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateLabel = dateRange?.from
    ? isCompleteRange(dateRange)
      ? `${fmtDate(dateRange.from)} – ${fmtDate(dateRange.to)}`
      : `${fmtDate(dateRange.from)} → pick check-out`
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);
    setTouched({ email: true, phone: true });
    setErrors({ email: emailErr, phone: phoneErr });
    if (emailErr || phoneErr) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero strip */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 text-center" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
        <div className="text-[10px] tracking-[0.25em] uppercase mb-3.5 font-semibold" style={{ color: 'var(--v2-brass-light)' }}>— Reserve</div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight sm:leading-none mb-4 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          Check availability.
        </h1>
        <p className="text-[13px] sm:text-[14px] opacity-80 max-w-[520px] mx-auto leading-relaxed">
          Lora answers personally. Most inquiries get a response within a few hours.
        </p>
      </section>

      {/* Form */}
      <section className="py-14 sm:py-20 px-5 sm:px-8" style={{ background: 'var(--v2-cream)' }}>
        {submitted ? (
          <div className="max-w-xl mx-auto p-12 text-center" style={{ background: 'var(--v2-cream-warm)' }}>
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-3xl mb-3 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>Inquiry sent.</h2>
            <p style={{ color: 'var(--v2-ink-mid)' }}>Lora will be in touch shortly. Or call directly: <a href="tel:7069229958" style={{ color: 'var(--v2-forest)', fontFamily: 'var(--v2-font-display)' }}>706.922.9958</a>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 sm:p-10" style={{ background: 'var(--v2-cream)', border: '1px solid var(--v2-line)' }}>
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Full Name *</div>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="w-full p-3 outline-none"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                />
              </label>
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Email *</div>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => {
                    const v = e.target.value;
                    setFormData(p => ({ ...p, email: v }));
                    if (touched.email) setErrors(p => ({ ...p, email: validateEmail(v) }));
                  }}
                  onBlur={() => {
                    setTouched(p => ({ ...p, email: true }));
                    setErrors(p => ({ ...p, email: validateEmail(formData.email) }));
                  }}
                  className="w-full p-3 outline-none"
                  style={{
                    background: 'transparent',
                    border: `1px solid ${touched.email && errors.email ? '#dc2626' : 'var(--v2-line)'}`,
                    fontFamily: 'var(--v2-font-display)',
                    fontSize: 16,
                  }}
                />
                {touched.email && errors.email && <p className="text-[11px] mt-1.5 font-semibold" style={{ color: '#dc2626' }}>{errors.email}</p>}
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Phone</div>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => {
                    const v = e.target.value;
                    setFormData(p => ({ ...p, phone: v }));
                    if (touched.phone) setErrors(p => ({ ...p, phone: validatePhone(v) }));
                  }}
                  onBlur={() => {
                    setTouched(p => ({ ...p, phone: true }));
                    setErrors(p => ({ ...p, phone: validatePhone(formData.phone) }));
                  }}
                  className="w-full p-3 outline-none"
                  style={{
                    background: 'transparent',
                    border: `1px solid ${touched.phone && errors.phone ? '#dc2626' : 'var(--v2-line)'}`,
                    fontFamily: 'var(--v2-font-display)',
                    fontSize: 16,
                  }}
                />
                {touched.phone && errors.phone && <p className="text-[11px] mt-1.5 font-semibold" style={{ color: '#dc2626' }}>{errors.phone}</p>}
              </label>
              <label className="block">
                <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Guests *</div>
                <input
                  required
                  type="number"
                  min={1}
                  max={12}
                  value={formData.guests}
                  onChange={e => setFormData(p => ({ ...p, guests: e.target.value }))}
                  className="w-full p-3 outline-none"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                />
              </label>
            </div>

            <label className="block mb-5">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Property *</div>
              <select
                required
                value={formData.property}
                onChange={e => setFormData(p => ({ ...p, property: e.target.value }))}
                className="w-full p-3 outline-none"
                style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
              >
                <option value="">Select a property…</option>
                {PROPERTIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>

            {/* Date range picker */}
            <div className="mb-5">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Desired Dates *</div>
              <div className="relative" ref={calendarRef}>
                <button
                  type="button"
                  onClick={() => setShowCalendar(v => !v)}
                  className="w-full p-3 text-left flex items-center gap-2.5"
                  style={{ background: 'transparent', border: '1px solid var(--v2-line)', color: dateLabel ? 'var(--v2-ink)' : 'var(--v2-ink-light)', fontFamily: 'var(--v2-font-display)', fontSize: 16 }}
                >
                  <svg className="w-4 h-4 shrink-0" style={{ color: 'var(--v2-brass)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="flex-1 truncate">{dateLabel ?? 'Select check-in → check-out'}</span>
                </button>
                {showCalendar && (
                  <div className="absolute z-50 mt-2 overflow-x-auto" style={{ background: 'var(--v2-cream)', boxShadow: '0 18px 48px rgba(0,0,0,0.18)', border: '1px solid var(--v2-line)', left: 0, minWidth: 'min(660px, calc(100vw - 2rem))' }}>
                    <div className="p-4" ref={calendarInnerRef}>
                      <DayPicker mode="range" selected={dateRange} onSelect={handleRangeSelect} disabled={{ before: today }} numberOfMonths={2} pagedNavigation showOutsideDays={false} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <label className="block mb-7">
              <div className="text-[10px] tracking-[0.15em] uppercase mb-2 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>Notes</div>
              <textarea
                rows={4}
                value={formData.message}
                onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                className="w-full p-3 outline-none"
                style={{ background: 'transparent', border: '1px solid var(--v2-line)', fontFamily: 'var(--v2-font-body)', fontSize: 14, resize: 'vertical' }}
              />
            </label>

            <button type="submit" className="w-full py-4 text-[11px] tracking-[0.18em] uppercase font-bold" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
              Send Inquiry →
            </button>
            <p className="text-center text-[11px] mt-3.5" style={{ color: 'var(--v2-ink-light)' }}>
              Or call Lora · <a href="tel:7069229958" style={{ fontFamily: 'var(--v2-font-display)', fontSize: 14, color: 'var(--v2-ink)' }}>706.922.9958</a>
            </p>
          </form>
        )}
      </section>
    </>
  );
}
