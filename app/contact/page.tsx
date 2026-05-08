import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactClient from './contact-client';

export const metadata: Metadata = {
  title: 'Contact — Check Availability & Get Pricing',
  description:
    'Contact Chigoe Creek Retreat to check availability and pricing for our luxury vacation rentals near Augusta, GA. Call Lora at 706-922-9958 or email sdvacationrentalproperties@gmail.com.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactClient />
    </Suspense>
  );
}
