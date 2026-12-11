import { siteConfig } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import { PinIcon } from './Icons'

export default function Areas() {
  const { areas } = siteConfig
  return (
    <section id="areas" className="section" aria-labelledby="areas-title">
      <div className="container">
        <p className="kicker">Areas served</p>
        <h2 id="areas-title">{areas.heading}</h2>
        <p className="lead">Helping buyers and sellers across the Greater Sacramento area, including:</p>
        <ul className="chips">
          {areas.verified.map((a) => (
            <li key={a.name} className="chip">
              <PinIcon width={18} height={18} />
              <span>
                {a.name}
                {a.note && <small> ({a.note})</small>}
              </span>
            </li>
          ))}
        </ul>
        {areas.morePlaceholder && (
          <p className="note">
            <PlaceholderBadge>Placeholder</PlaceholderBadge> {areas.moreNote}
          </p>
        )}
      </div>
    </section>
  )
}
