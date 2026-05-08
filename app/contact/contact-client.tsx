'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { DayPicker } from 'react-day-picker';
import type { DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';

const PROPERTY_MAP: Record<string, string> = {
  'estate':       'The Estate (6,270 sq ft · Sleeps 6)',
  'lake-house':   'Private Lake House (Sleeps 8)',
  'townhome-1br': '1BR Masters Townhome (Sleeps 2)',
  'townhome-2br': '2BR Masters Townhome (Sleeps 4)',
};

function fmt(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ContactPage() {
  const searchParams = useSearchParams();
  const prefilledProperty = PROPERTY_MAP[searchParams.get('property') ?? ''] ?? '';

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', property: prefilledProperty, dates: '', guests: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Inline validation
  const [errors, setErrors]   = useState({ email: '', phone: '' });
  const [touched, setTouched] = useState({ email: false, phone: false });

  const validateEmail = (v: string) => {
    if (!v) return 'Email is required';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address';
  };
  const validatePhone = (v: string) => {
    if (!v) return ''; // optional field
    const digits = v.replace(/\D/g, '');
    // Accept 10-digit US numbers, or 11-digit with leading 1
    return (digits.length === 10 || (digits.length === 11 && digits[0] === '1'))
      ? ''
      : 'Please enter a valid 10-digit phone number';
  };

  // Date range picker state
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const calendarInnerRef = useRef<HTMLDivElement>(null);

  // Close calendar on outside click
  useEffect(() => {
    if (!showCalendar) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showCalendar]);

  // Force months side-by-side — react-day-picker default flex-wrap:wrap
  // stacks them when the container is tight; set nowrap directly on the element.
  useEffect(() => {
    if (!showCalendar || !calendarInnerRef.current) return;
    const months = calendarInnerRef.current.querySelector('.rdp-months') as HTMLElement | null;
    if (months) {
      months.style.flexWrap = 'nowrap';
      months.style.gap = '1.25rem';
    }
  }, [showCalendar]);

  // A "complete" range has two distinct dates (at least 1 night).
  // Use a concrete type so TypeScript can narrow `from` and `to` to `Date`.
  type CompleteRange = DateRange & { from: Date; to: Date };
  const isComplete = (r: DateRange | undefined): r is CompleteRange =>
    !!(r?.from && r?.to && r.from.getTime() !== r.to.getTime());

  const handleRangeSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    if (isComplete(range)) {
      setFormData(p => ({ ...p, dates: `${fmt(range.from)} – ${fmt(range.to)}` }));
      // Brief delay so user sees the completed range before the calendar closes
      setTimeout(() => setShowCalendar(false), 250);
    } else {
      setFormData(p => ({ ...p, dates: '' }));
    }
  };

  const clearDates = () => {
    setDateRange(undefined);
    setFormData(p => ({ ...p, dates: '' }));
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Label shown in the trigger button
  const dateLabel = dateRange?.from
    ? isComplete(dateRange)
      ? `${fmt(dateRange.from)} – ${fmt(dateRange.to)}`
      : `${fmt(dateRange.from)} → pick check-out`
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Touch both validated fields so errors show if untouched
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);
    setTouched({ email: true, phone: true });
    setErrors({ email: emailErr, phone: phoneErr });
    if (emailErr || phoneErr) return;
    setSubmitted(true);
  };

  const properties = [
    'The Estate (6,270 sq ft · Sleeps 6)',
    'Private Lake House (Sleeps 8)',
    '1BR Masters Townhome (Sleeps 2)',
    '2BR Masters Townhome (Sleeps 4)',
    'Not sure yet — please advise',
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 pt-32 sm:py-32 sm:pt-44 overflow-hidden" style={{ background: 'var(--forest-dark)' }}>
        <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-10 overflow-hidden" style={{ background: 'radial-gradient(circle, #c8923a, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="section-label mb-4" style={{ color: '#c8923a' }}>Get in Touch</div>
          <h1 className="serif text-4xl sm:text-5xl font-bold text-white mb-4">Check Availability</h1>
          <p className="text-base sm:text-xl text-white/65">
            Contact Lora, our property manager, to check availability, get pricing, and plan your stay.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-14 md:py-20" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-5 gap-10 lg:gap-12">

          {/* Info sidebar */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <div>
              <h2 className="serif text-xl md:text-2xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>Contact Information</h2>
              <ul className="space-y-4 md:space-y-5">
                <li>
                  <a href="tel:7069229958" className="flex items-start gap-4 group min-h-[44px]">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#c8923a' }}>
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-light)' }}>Phone</div>
                      <div className="font-semibold group-hover:underline" style={{ color: 'var(--forest-dark)' }}>706-922-9958</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>Ask for Lora</div>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:sdvacationrentalproperties@gmail.com" className="flex items-start gap-4 group min-h-[44px]">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#c8923a' }}>
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-light)' }}>Email</div>
                      <div className="font-semibold text-sm break-all group-hover:underline" style={{ color: 'var(--forest-dark)' }}>sdvacationrentalproperties@gmail.com</div>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#c8923a' }}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-light)' }}>Mailing Address</div>
                    <div className="font-semibold" style={{ color: 'var(--forest-dark)' }}>Chigoe Creek Retreat</div>
                    <div className="text-sm" style={{ color: 'var(--text-mid)' }}>PO BOX 2111<br />Augusta, GA 30903</div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Directions */}
            <div className="p-5 md:p-6 rounded-2xl" style={{ background: 'var(--cream)' }}>
              <h3 className="font-bold mb-3" style={{ color: 'var(--forest-dark)' }}>Directions to the Estate</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>
                Take Washington Road to Pollards Corner. Continue straight for 3 miles. Eubank Drive is the second left after crossing Keg Creek Bridge. Go 1 mile down Eubank Drive — look for the large green steel gated entrance on the right.
              </p>
            </div>

            {/* Masters week tip */}
            <div className="p-5 md:p-6 rounded-2xl border-2" style={{ borderColor: '#c8923a', background: '#fffbf0' }}>
              <div className="flex gap-3">
                <span className="text-xl">⭐</span>
                <div>
                  <div className="font-semibold mb-1" style={{ color: 'var(--forest-dark)' }}>Masters Week Tip</div>
                  <p className="text-sm" style={{ color: 'var(--text-mid)' }}>
                    Townhomes near Augusta National book out extremely early for Masters week. Contact us as soon as possible to secure your dates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex items-center justify-center p-10 sm:p-12 rounded-3xl text-center" style={{ background: 'var(--cream)' }}>
                <div>
                  <div className="text-5xl mb-4">✅</div>
                  <h2 className="serif text-2xl md:text-3xl font-bold mb-3" style={{ color: 'var(--forest-dark)' }}>Message Sent!</h2>
                  <p style={{ color: 'var(--text-mid)' }}>
                    Thank you for reaching out. Lora will be in touch shortly to confirm availability and pricing.
                  </p>
                  <p className="text-sm mt-4 font-semibold" style={{ color: 'var(--text-light)' }}>
                    Or call directly: <a href="tel:7069229958" className="underline" style={{ color: '#c8923a' }}>706-922-9958</a>
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl shadow-sm" style={{ background: 'white' }}>
                <h2 className="serif text-xl md:text-2xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>Availability Request</h2>

                {/* Name + email */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Smith"
                      autoComplete="name"
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="form-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@email.com"
                      autoComplete="email"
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
                      className="form-field"
                      style={touched.email && errors.email ? { borderColor: '#dc2626' } : undefined}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {touched.email && errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs font-medium" style={{ color: '#dc2626' }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone + guests */}
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Phone</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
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
                      className="form-field"
                      style={touched.phone && errors.phone ? { borderColor: '#dc2626' } : undefined}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {touched.phone && errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs font-medium" style={{ color: '#dc2626' }}>
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Number of Guests *</label>
                    <input
                      required
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="8"
                      placeholder="2"
                      value={formData.guests}
                      onChange={e => setFormData(p => ({ ...p, guests: e.target.value }))}
                      className="form-field"
                    />
                  </div>
                </div>

                {/* Property */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Property of Interest *</label>
                  <select
                    required
                    value={formData.property}
                    onChange={e => setFormData(p => ({ ...p, property: e.target.value }))}
                    className="form-field"
                  >
                    <option value="">Select a property…</option>
                    {properties.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>

                {/* ── Date range picker ── */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>
                    Desired Dates *
                  </label>

                  <div className="relative" ref={calendarRef}>
                    {/* Trigger button */}
                    <button
                      type="button"
                      onClick={() => setShowCalendar(v => !v)}
                      className="form-field w-full text-left flex items-center gap-2.5"
                      style={{ color: dateLabel ? 'var(--text-dark)' : '#a89e92' }}
                    >
                      <svg className="w-4 h-4 shrink-0" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="flex-1 truncate">
                        {dateLabel ?? 'Select check-in → check-out'}
                      </span>
                      {dateLabel && (
                        <span
                          role="button"
                          aria-label="Clear dates"
                          onClick={e => { e.stopPropagation(); clearDates(); }}
                          className="text-xs px-1.5 py-0.5 rounded hover:bg-gray-100 shrink-0"
                          style={{ color: 'var(--text-light)' }}
                        >
                          ✕
                        </span>
                      )}
                    </button>

                    {/* Calendar popover */}
                    {showCalendar && (
                      <div
                        className="absolute z-50 mt-2 rounded-2xl shadow-2xl border overflow-x-auto"
                        style={{
                          background: 'white',
                          borderColor: '#e8e0d8',
                          left: 0,
                          /* Two months side-by-side need ~660px; overflow-x-auto handles narrow screens */
                          minWidth: 'min(660px, calc(100vw - 2rem))',
                          maxWidth: 'min(720px, calc(100vw - 2rem))',
                        }}
                      >
                        <div className="p-3 sm:p-4" ref={calendarInnerRef}>
                          <DayPicker
                            mode="range"
                            selected={dateRange}
                            onSelect={handleRangeSelect}
                            disabled={{ before: today }}
                            numberOfMonths={2}
                            pagedNavigation
                            showOutsideDays={false}
                          />
                        </div>

                        {/* Status hint at bottom of popover */}
                        <div
                          className="px-4 py-3 border-t text-xs text-center"
                          style={{ borderColor: '#f0ebe3', color: 'var(--text-light)' }}
                        >
                          {!dateRange?.from && 'Click a date to set your check-in'}
                          {dateRange?.from && !isComplete(dateRange) && (
                            <span style={{ color: '#c8923a', fontWeight: 600 }}>
                              Check-in: {fmt(dateRange.from)} — now pick your check-out date
                            </span>
                          )}
                          {isComplete(dateRange) && (
                            <span style={{ color: 'var(--forest-light)', fontWeight: 600 }}>
                              ✓ {fmt(dateRange.from)} → {fmt(dateRange.to)} ({Math.round((dateRange.to.getTime() - dateRange.from.getTime()) / 86400000)} nights)
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-dark)' }}>Additional Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your stay — occasion, group type, any questions…"
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="form-field"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary w-full text-base py-4 justify-center">
                  Submit Availability Request
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <p className="text-xs text-center mt-3" style={{ color: 'var(--text-light)' }}>
                  Or call Lora directly at <a href="tel:7069229958" className="font-semibold underline" style={{ color: '#c8923a' }}>706-922-9958</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
