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
import listingPoster from './assets/listing-poster.webp'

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

  // Main photo: the portrait from her business card, restored at Alexander’s
  // request on Dec 15, 2026. These are the exact files from the first build
  // (src/assets/jenny-480.webp, jenny-720.webp), unchanged. The birthday-dinner
  // photo (jenny-main-480.webp, jenny-main-720.webp) is kept in the repo in case
  // it is needed again.
  headshot: {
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

  // First card: 3565 Preta Way. Address, price, beds and baths read from the
  // printed flyer shown in Jenny’s listing video (about 0:10–0:11). Web check
  // (Coldwell Banker, Century 21, Dec 2026): Active, $605,990, 3 bd, 2.5 ba.
  // The other cards are PLACEHOLDERS. No addresses, prices or photos are invented.
  listings: {
    intro:
      'Watch the video tour of 3565 Preta Way. The other cards are layout placeholders until more listings are added.',
    featured: {
      status: 'Active listing',
      address: '3565 Preta Way',
      city: 'Rancho Cordova, CA 95742',
      price: '$605,990',
      priceNote: 'List price as of Dec 2026',
      specs: ['3 bd', '2.5 ba'],
      detail: 'New construction (Lennar), 2026',
      listedBy: 'Listed by Jenny Morales',
      video: {
        // In public/, so it is served as-is (not bundled). BASE_URL keeps the
        // GitHub Pages project path.
        src: `${import.meta.env.BASE_URL}video/3565-preta-way-tour.mp4`,
        poster: listingPoster,
        width: 540,
        height: 960,
        label: 'Video tour of 3565 Preta Way, Rancho Cordova, with narration by Jenny Morales',
      },
    },
    placeholderCards: [{ id: 'l2' }, { id: 'l3' }],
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
    'Two more featured listings (address, price, photos, listing-broker details)',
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
