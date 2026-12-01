import config from '../site.config.json' with { type: 'json' };
import { hoursSummary, parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Somewhere quiet to begin.";
export const introduction: string = "Counselling and psychology for adults and couples on the Kingston Foreshore. Unhurried sessions, clear fees, and people you can read about before you call.";
export const publicEmail: string = "hello@stillwaterswellbeing.example";
export const publicPhone: string = "(02) 5550 4127";
export const serviceArea: string = "Australia";
export const officeAddress: string = "Suite 3, 9 Eastlake Parade\nKingston\nACT\n2604\nAU";
export const locationNote: string = "On the Kingston Foreshore, a short walk from the lake path beside Lake Burley Griffin.";
export const accessNotes: string = "Step-free entry from Eastlake Parade and lift access to Suite 3\nA quiet waiting room with staggered appointment times\nFree 2-hour street parking on Eastlake Parade";
export const openingSchedule: string = "Mo-Th 08:00–20:00; Fr 08:00–17:00; Sa 09:00–13:00";
export const acknowledgement: string = "We acknowledge the Ngunnawal people, Traditional Custodians of the land on which we work.";

export const demoLandmark: string = "Lake Burley Griffin";

const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = officeAddress.split('\n');
const address = streetAddress
  ? { streetAddress, addressLocality, addressRegion, postalCode, addressCountry }
  : null;
const addressLine = [addressLocality, [addressRegion, postalCode].filter(Boolean).join(' ')].filter(Boolean).join(' ');
const formattedAddress = [streetAddress, addressLine].filter(Boolean).join(', ');
const countryName = address ? new Intl.DisplayNames('en', { type: 'region' }).of(address.addressCountry) : '';
const hours = parseOpeningHours(openingSchedule);
const [, primary, secondary] = /^(.*?)\s+(Wellbeing|Psychology|Counselling|Counseling|Therapy)$/i.exec(config.name) ?? [];

export const business = {
  name: config.name,
  description: config.description,
  wordmark: { primary: primary || config.name, secondary },
  introduction,
  email: publicEmail,
  phone: publicPhone,
  phoneTel: publicPhone.replace(/[^\d+]/g, ''),
  serviceArea,
  address,
  formattedAddress,
  mapQuery: [formattedAddress, countryName].filter(Boolean).join(', '),
  locationNote,
  accessNotes: accessNotes.split('\n').map(note => note.trim()).filter(Boolean),
  hours,
  hoursSummary: hoursSummary(hours),
  priceRange: '$$',
  enquiries: {
    introduction:
      'Send an enquiry for a first appointment, a question about fit or fees, or a waitlist request. We reply within two business days to arrange a free 15-minute fit call.',
    usefulToInclude: [
      'Who you would like to see, or "no preference"',
      'Whether you are looking for individual or couples sessions',
      'Whether you prefer in-person sessions or telehealth',
      'Days and times that usually suit you',
      ...(addressCountry === 'AU' ? ['Whether you have, or plan to get, a GP Mental Health Treatment Plan'] : []),
      'The best way and time to reach you',
    ],
  },
  acknowledgement,
};

export const isAustralianPractice = business.address?.addressCountry === 'AU';
export const feesLabel = isAustralianPractice ? 'Fees & rebates' : 'Fees';

export type Business = typeof business;
export type PostalAddress = NonNullable<Business['address']>;
