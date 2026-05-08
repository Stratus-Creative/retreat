import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://chigoecreek.com'),
  title: {
    default: 'Chigoe Creek Retreat | Luxury Vacation Rentals in Augusta, GA',
    template: '%s | Chigoe Creek Retreat',
  },
  description:
    'Luxury vacation rental properties near Augusta, GA and The Masters. Private 6,270 sq ft estate with saltwater pool on 20 acres, lakefront home with dock on Clarks Hill Lake, and Masters-adjacent townhomes. Call 706-922-9958.',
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
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Chigoe Creek Retreat',
    title: 'Chigoe Creek Retreat | Luxury Vacation Rentals in Augusta, GA',
    description:
      'Private luxury estate with saltwater pool on 20 acres, lakefront home with dock, and Masters-adjacent townhomes. Augusta, GA. Call 706-922-9958.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chigoe Creek Retreat | Luxury Vacation Rentals in Augusta, GA',
    description:
      'Private luxury estate, lakefront home with dock, and Masters-adjacent townhomes in Augusta, GA.',
  },
  robots: { index: true, follow: true },
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: 'Chigoe Creek Retreat',
  alternateName: 'CCR',
  description:
    'Luxury vacation rental properties in Augusta, GA including a private 6,270 sq ft estate with saltwater pool on 20 acres, lakefront home with dock on Clarks Hill Lake, and two townhomes steps from the South Gate of Augusta National Golf Club.',
  url: 'https://chigoecreek.com',
  telephone: '+1-706-922-9958',
  email: 'sdvacationrentalproperties@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'PO BOX 2111',
    addressLocality: 'Augusta',
    addressRegion: 'GA',
    postalCode: '30903',
    addressCountry: 'US',
  },
  areaServed: { '@type': 'City', name: 'Augusta', addressRegion: 'GA' },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Saltwater Swimming Pool', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Private Pond', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Boat Dock', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gated Entry', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gourmet Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Game Room', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Outdoor Kitchen', value: true },
  ],
  priceRange: '$$$$',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="llms" href="/llms.txt" type="text/plain" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
