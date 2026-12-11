import { useState } from 'react'
import { siteConfig } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import VideoModal from './VideoModal'
import { HomeIcon } from './Icons'

function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
    </svg>
  )
}

export default function Listings() {
  const { listings } = siteConfig
  const f = listings.featured
  const [open, setOpen] = useState(false)

  return (
    <section id="listings" className="section section-alt" aria-labelledby="listings-title">
      <div className="container">
        <p className="kicker">Listings</p>
        <h2 id="listings-title">Featured listings</h2>
        <p className="lead">{listings.intro}</p>
        <ul className="card-grid">
          <li className="card listing-card featured-listing">
            <button
              type="button"
              className="listing-video-thumb"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
            >
              <img
                src={f.video.poster}
                width={f.video.width}
                height={f.video.height}
                alt=""
                decoding="async"
              />
              <span className="status-pill">{f.status}</span>
              <span className="play-badge" aria-hidden="true">
                <PlayIcon />
              </span>
              <span className="thumb-caption">
                Video tour
              </span>
            </button>
            <div className="listing-body">
              <h3>{f.address}</h3>
              <p className="dim">{f.city}</p>
              <p className="listing-price">
                {f.price} <span className="price-note">{f.priceNote}</span>
              </p>
              <p className="listing-specs">{f.specs.join(' · ')}</p>
              <p className="dim">{f.detail}</p>
              <p className="dim small">{f.listedBy}</p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen(true)} aria-haspopup="dialog">
                <PlayIcon /> Watch video tour
              </button>
            </div>
          </li>
          {listings.placeholderCards.map((c, i) => (
            <li key={c.id} className="card listing-card">
              <div className="listing-img" role="img" aria-label="Listing photo placeholder">
                <HomeIcon width={44} height={44} />
                <PlaceholderBadge className="listing-badge">Placeholder</PlaceholderBadge>
              </div>
              <div className="listing-body">
                <h3>Listing placeholder {i + 2}</h3>
                <p className="dim">Address to be added</p>
                <p className="dim">Price to be added</p>
                <p className="dim">Beds · Baths · Sq ft to be added</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <VideoModal video={f.video} title={`Video tour: ${f.address}, ${f.city}`} onClose={() => setOpen(false)} />
      )}
    </section>
  )
}
