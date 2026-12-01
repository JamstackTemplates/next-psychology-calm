import { business } from '../content/business.ts';
import { clinicians } from '../content/clinicians.ts';
import { absoluteUrl } from './paths.ts';

/** MedicalClinic JSON-LD derived from content; no ratings, reviews or testimonials. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address } = business;
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    priceRange: business.priceRange,
    ...(address ? { address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      ...(address.addressRegion ? { addressRegion: address.addressRegion } : {}),
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.addressCountry,
    } } : {}),
    ...(business.serviceArea ? { areaServed: business.serviceArea } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    employee: clinicians.map(clinician => ({
      '@type': 'Person',
      name: clinician.name,
      jobTitle: clinician.roleLabel,
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
