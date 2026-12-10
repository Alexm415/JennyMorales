import { siteConfig } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import { HomeIcon } from './Icons'

export default function Listings() {
  const { listings } = siteConfig
  return (
    <section id="listings" className="section section-alt" aria-labelledby="listings-title">
      <div className="container">
        <p className="kicker">Listings</p>
        <h2 id="listings-title">Featured listings</h2>
        <p className="lead">{listings.intro}</p>
        <ul className="card-grid">
          {listings.cards.map((c, i) => (
            <li key={c.id} className="card listing-card">
              <div className="listing-img" role="img" aria-label="Listing photo placeholder">
                <HomeIcon width={44} height={44} />
                <PlaceholderBadge className="listing-badge">Placeholder</PlaceholderBadge>
              </div>
              <div className="listing-body">
                <h3>Listing placeholder {i + 1}</h3>
                <p className="dim">Address to be added</p>
                <p className="dim">Price to be added</p>
                <p className="dim">Beds · Baths · Sq ft to be added</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
