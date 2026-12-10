// =============================================================================
// Jenny Morales, REALTOR®: site content and facts
// -----------------------------------------------------------------------------
// This is the ONE file to edit when new details arrive (bio, real listings,
// testimonials, a better headshot, social links, form backend, etc.).
//
// Anything with `placeholder: true` is shown on the page with a visible
// "Placeholder" mark. Do not invent facts in this file. Every verified fact
// lists its source. Retrieved December 10, 2026 unless a source says otherwise.
//
// Sources
//   CARD  Jenny's printed business card (photo supplied by Alexander)
//   KW    https://jennymorales.kw.com and https://jennymorales.kw.com/about
//   DRE   https://www2.dre.ca.gov/PublicASP/pplinfo.asp?License_id=02227207
// =============================================================================

import headshot480 from './assets/jenny-480.webp'
import headshot720 from './assets/jenny-720.webp'

export const siteConfig = {
  person: {
    name: 'Jenny Morales',
    // CARD: "REALTOR® | DRE# 02227207". KW site About page: "Realtor."
    title: 'REALTOR®',
    dre: '02227207',
    // KW site profile lists English and Spanish.
    languages: ['English', 'Spanish'],
    // The brokerage's own website for her (CARD, KW).
    website: { href: 'https://jennymorales.kw.com', display: 'jennymorales.kw.com' },
  },

  // CARD: "415.368.2537 cell" and "916.788.8800 office".
  phones: [
    { label: 'Cell', display: '415-368-2537', tel: '+14153682537', primary: true },
    { label: 'Office', display: '916-788-8800', tel: '+19167888800' },
  ],

  // CARD and KW site: jennymorales@kw.com
  email: 'jennymorales@kw.com',

  // CARD (brokerage line, address, independently-owned line) and KW home page
  // (office address). Broker DRE# 01272617 is on the card and in the DRE record.
  brokerage: {
    name: 'Keller Williams® Realty Roseville',
    plainName: 'Keller Williams Realty Roseville',
    brokerDre: '01272617',
    address: {
      line1: '548 Gibson Drive, Suite 200',
      city: 'Roseville',
      state: 'CA',
      zip: '95678',
    },
    independentLine: 'Each office is independently owned and operated.',
  },

  // Legal line. Plain text only: no Equal Housing or REALTOR®/MLS logo images.
  equalHousing: 'Equal Housing Opportunity',

  // Headshot. Cropped from the photo on her business card.
  headshot: {
    placeholder: true,
    note: 'Temporary photo taken from her business card. Replace with a professional headshot.',
    alt: 'Portrait of Jenny Morales',
    src480: headshot480,
    src720: headshot720,
    width: 720,
    height: 900,
  },

  hero: {
    // Generic and claim-free.
    headline: 'Buying and selling homes in the Greater Sacramento area',
    subline: 'Reach out to talk about your next move.',
  },

  about: {
    // PLACEHOLDER: Jenny writes (or approves) her own bio.
    bioPlaceholder: true,
    bioLabel: 'About Jenny',
    bio: [
      'Bio placeholder. Jenny’s own words about her background, her approach to working with buyers and sellers, and what clients can expect will go here.',
    ],
    // Only verified facts. See sources above.
    facts: [
      { label: 'License', value: 'California REALTOR®, DRE# 02227207' },
      { label: 'Brokerage', value: 'Keller Williams Realty Roseville' },
      { label: 'Languages', value: 'English and Spanish' },
      { label: 'Office', value: 'Roseville, CA' },
    ],
  },

  // Generic descriptions, no performance claims.
  services: [
    {
      id: 'buying',
      title: 'Buying a home',
      icon: 'key',
      text: 'Talk through what you are looking for, tour homes, and get help understanding each step from offer to closing.',
    },
    {
      id: 'selling',
      title: 'Selling a home',
      icon: 'sign',
      text: 'Discuss pricing, preparing your home, and how it will be marketed, with support through to closing.',
    },
    {
      id: 'first-time',
      title: 'First-time buyers',
      icon: 'home',
      text: 'New to buying? Get a clear walk-through of the process and your questions answered along the way.',
    },
  ],

  // “Greater Sacramento area” is the service area. The four cities below are
  // each supported by a verified source (Sacramento, Rancho Cordova, Rocklin
  // from Jenny’s own client communications; Roseville from her office
  // address on the CARD and the KW site).
  areas: {
    heading: 'Greater Sacramento area',
    verified: [
      { name: 'Sacramento' },
      { name: 'Rancho Cordova' },
      { name: 'Rocklin' },
      { name: 'Roseville', note: 'Office location' },
    ],
    // PLACEHOLDER: confirm any other cities with Jenny before adding them.
    morePlaceholder: true,
    moreNote: 'Additional cities and neighborhoods to be confirmed with Jenny.',
  },

  // PLACEHOLDER cards only. No addresses, prices or photos are invented.
  listings: {
    placeholder: true,
    intro:
      'Listing cards below are layout placeholders. Real listings, with address, price, photos and listing-broker details, will replace them.',
    cards: [{ id: 'l1' }, { id: 'l2' }, { id: 'l3' }],
  },

  // PLACEHOLDER cards only. No quotes are invented.
  testimonials: {
    placeholder: true,
    intro:
      'Placeholders. Add real client testimonials here, only with each client’s written permission.',
    cards: [{ id: 't1' }, { id: 't2' }],
  },

  // The contact form has no backend. It opens the visitor’s email app with a
  // pre-filled message to the address above.
  // TODO: swap for a real form service (Formspree, Netlify Forms, etc.).
  form: {
    placeholder: true,
    interests: ['Buying a home', 'Selling a home', 'First-time buyer', 'Not sure yet'],
    subject: 'Website inquiry for Jenny Morales',
  },

  // Everything Alexander still needs to supply. Mirrored in the README.
  placeholders: [
    'About bio (Jenny’s own words)',
    'Professional headshot (current photo is cropped from her business card)',
    'Featured listings (address, price, photos, listing-broker details)',
    'Client testimonials (real quotes with written permission)',
    'Contact form backend (currently opens the visitor’s email app)',
    'Social media links (none verified yet)',
    'Additional service-area cities and neighborhoods',
    'Years of experience, specialties, awards (none verified, none shown)',
    'Final live URL, canonical link and absolute og:image URL',
    'Brokerage approval of the advertising and exact brokerage display name',
  ],
}

export const mailto = (subject, body) => {
  const q = []
  if (subject) q.push(`subject=${encodeURIComponent(subject)}`)
  if (body) q.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${siteConfig.email}${q.length ? `?${q.join('&')}` : ''}`
}
