import type { Metadata } from 'next';
import './v2.css';
import { PageTransition } from './_components/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://chigoecreek.com'),
  title: {
    default: 'Chigoe Creek Retreat — Luxury Vacation Rentals near Augusta, GA',
    template: '%s | Chigoe Creek Retreat',
  },
  description:
    'Four owner-managed luxury vacation rentals near Augusta National. The Estate (6,270 sq ft), Private Lake House on Clarks Hill, and two Masters townhomes at the South Gate. Direct booking — no platform fees. Call Lora at 706-922-9958.',
  keywords: [
    'luxury vacation rental Augusta GA',
    'Augusta vacation rental Masters golf',
    'Chigoe Creek Retreat',
    'private estate rental Augusta',
    'Masters golf week rental',
    'lake house rental Augusta GA',
    'vacation rental near Augusta National',
    'Clarks Hill Lake vacation rental',
    'luxury rental Appling Georgia',
    'direct booking vacation rental',
    'owner managed vacation rental Augusta',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Chigoe Creek Retreat',
    title: 'Chigoe Creek Retreat — Luxury Vacation Rentals near Augusta, GA',
    description:
      'Four owner-managed luxury vacation rentals near Augusta National. Direct booking — call Lora at 706-922-9958.',
    images: [
      {
        url: '/images/estate/hero-featured.jpg',
        width: 1920,
        height: 1080,
        alt: 'The Estate at Chigoe Creek Retreat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chigoe Creek Retreat — Luxury Vacation Rentals',
    description:
      'Four owner-managed properties near Augusta National. Direct booking, no platform fees.',
    images: ['/images/estate/hero-featured.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="v2-root min-h-screen">
      <PageTransition>{children}</PageTransition>
    </div>
  );
}
