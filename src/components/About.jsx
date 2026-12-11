import { siteConfig } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'

export default function About() {
  const { about } = siteConfig
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <p className="kicker">About</p>
          <h2 id="about-title">{about.bioLabel}</h2>
          {about.bioPlaceholder && <PlaceholderBadge>Bio placeholder</PlaceholderBadge>}
          {about.bio.map((p) => (
            <p key={p} className={about.bioPlaceholder ? 'muted-block' : undefined}>
              {p}
            </p>
          ))}
        </div>
        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
