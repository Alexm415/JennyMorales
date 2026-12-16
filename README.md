# Jenny Morales, REALTOR®

A single-page personal real estate website for Jenny Morales (Keller Williams Realty Roseville), built with React, Vite and plain CSS. Mobile-first, black / KW-style red / white to match her business card.

**This repository is private. Do not make it public or deploy it until Alexander says to.**

## Run locally

```bash
npm install
VITE_BASE=/ npm run dev       # http://localhost:5173/
VITE_BASE=/ npm run build
VITE_BASE=/ npm run preview
```

Without `VITE_BASE` the build uses `/JennyMorales/` (a GitHub Pages project path). Nothing is deployed.

## Editing content

Every fact lives in [`src/siteConfig.js`](src/siteConfig.js). Anything marked `placeholder: true` is shown on the page with a visible **Placeholder** badge. Do not invent facts in that file.

## Verified facts and sources

Retrieved December 10, 2026.

| Fact | Source |
| --- | --- |
| Name, REALTOR®, DRE# 02227207, cell 415.368.2537, office 916.788.8800, jennymorales@kw.com, jennymorales.kw.com | Jenny's business card (photo from Alexander) |
| Keller Williams Realty Roseville, broker DRE# 01272617, 548 Gibson Drive, Suite 200, Roseville, CA 95678, "Each office is independently owned and operated" | Business card; office address also on [jennymorales.kw.com](https://jennymorales.kw.com) |
| English and Spanish; license #02227207 (CA); email jennymorales@kw.com | [jennymorales.kw.com](https://jennymorales.kw.com) and [/about](https://jennymorales.kw.com/about) |
| Salesperson "Morales, Jenny Johana", license 02227207, LICENSED, issued 11/09/2023, expires 11/08/2027, no disciplinary action, responsible broker license 01272617 (Dance Hall Investors Inc, 548 Gibson Dr, Roseville) | [CA DRE public license lookup](https://www2.dre.ca.gov/PublicASP/pplinfo.asp?License_id=02227207) |
| Service area "Greater Sacramento area": Sacramento, Rancho Cordova, Rocklin, Roseville | Jenny's own client communications (Sacramento, Rancho Cordova, Rocklin); office address (Roseville) |

Notes:

- `jennymorales.kw.com` answers curl with a 403 Cloudflare challenge but loads normally in a browser-style fetch.
- The DRE record lists a mailing address that looks residential. It is **not** used on the site.
- The DRE responsible-broker legal name (Dance Hall Investors Inc) differs from the card's brokerage display name (Keller Williams Realty Roseville). The site uses the card's name and the shared broker license number. Confirm the exact advertising name with the brokerage.

## Placeholders still to fill

| Placeholder | Where |
| --- | --- |
| About bio (Jenny's own words) | `about.bio` |
| Two more featured listings (address, price, photos, listing-broker details) | `listings` |
| Client testimonials (real quotes with written permission) | `testimonials` |
| Contact form backend (currently opens the visitor's email app) | `form`, `src/components/Contact.jsx` |
| Social media links (none verified) | not on the page yet |
| Additional service-area cities | `areas` |
| Years of experience, specialties, awards (none verified, none shown) | not on the page |
| Live URL, canonical link, absolute `og:image` URL | `index.html` |
| Brokerage approval of the advertising and exact display name | n/a |

## Main photo

The portrait from Jenny's business card, restored at Alexander's request on December 15, 2026. Files: `src/assets/jenny-480.webp`, `src/assets/jenny-720.webp` (4:5, 480x600 and 720x900). These are the exact files from the first build, restored unchanged from git history; the card portrait is low resolution. The `og.jpg` share image is likewise the original share image from the first build, which shows the card portrait. The previous main photo (Alexander's birthday-dinner shot) is kept in the repo at `src/assets/jenny-main-480.webp` and `src/assets/jenny-main-720.webp` but is not used on the site.

## Featured listing and video tour

The first Featured Listing card is **3565 Preta Way, Rancho Cordova, CA 95742**, $605,990, 3 bd / 2.5 ba, "New construction (Lennar), 2026", status "Active listing".

- Address, price, beds and baths were read from the printed flyer shown in Jenny's listing video (about 0:10–0:11).
- Web check, December 10, 2026: Coldwell Banker (https://www.coldwellbankerhomes.com/ca/rancho-cordova/3565-preta-way/pid_75001272/) and Century 21 show 3565 Preta Way as Active at $605,990, 3 bd, 2.5 ba, built 2026, with the same description text as the flyer. No listing was found for "3905 Prieta Way".
- "Lennar" as the builder comes from Jenny's voiceover in the video; it was not checked on the flyer.
- The mortgage-lender details on the flyer are not shown.
- Video: `public/video/3565-preta-way-tour.mp4`, H.264/AAC, vertical 540x960 (the source resolution), faststart, about 7.2 MB, `preload="none"`. It opens in a portrait modal with controls when the visitor clicks play; no autoplay. Poster frame from about 0:05 (kitchen). The flyer's exterior photo is too soft to use.

## Branding and compliance

- Plain text only for "Keller Williams®", "REALTOR®" and "Equal Housing Opportunity". The kw logo, REALTOR®/MLS logo and Equal Housing logo from the card are **not** reproduced.
- California requires the license number on advertising: DRE# 02227207 is in the hero, About, and footer. The footer also shows the brokerage name, broker DRE# 01272617, the office address and the independently-owned line.

## Performance

Self-hosted latin-subset fonts (Lato, Montserrat; OFL) with `font-display: swap` and preload; WebP headshot with `srcset`, explicit dimensions and a high-priority preload; small CSS inlined at build (`vite.config.js`); no third-party requests. Lighthouse (mobile, local preview): Performance 100, Accessibility 100, Best Practices 100, SEO 100.
