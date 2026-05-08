// Shared validation + helpers for the contact / availability request flow.
// Used by both v1 (app/contact/contact-client.tsx) and v2 (app/v2/contact/contact-client.tsx).

import type { DateRange } from 'react-day-picker';

export const PROPERTY_MAP: Record<string, string> = {
  'estate':       'The Estate (6,270 sq ft · Sleeps 6)',
  'lake-house':   'Private Lake House (Sleeps 8)',
  'townhome-1br': '1BR Masters Townhome (Sleeps 2)',
  'townhome-2br': '2BR Masters Townhome (Sleeps 4)',
};

export const PROPERTIES = [
  'The Estate (6,270 sq ft · Sleeps 6)',
  'Private Lake House (Sleeps 8)',
  '1BR Masters Townhome (Sleeps 2)',
  '2BR Masters Townhome (Sleeps 4)',
  'Not sure yet — please advise',
] as const;

export function fmtDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function validateEmail(v: string): string {
  if (!v) return 'Email is required';
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address';
}

export function validatePhone(v: string): string {
  if (!v) return ''; // optional field
  const digits = v.replace(/\D/g, '');
  return (digits.length === 10 || (digits.length === 11 && digits[0] === '1'))
    ? ''
    : 'Please enter a valid 10-digit phone number';
}

// A "complete" date range has two distinct dates (at least 1 night)
export type CompleteRange = DateRange & { from: Date; to: Date };
export function isCompleteRange(r: DateRange | undefined): r is CompleteRange {
  return !!(r?.from && r?.to && r.from.getTime() !== r.to.getTime());
}
