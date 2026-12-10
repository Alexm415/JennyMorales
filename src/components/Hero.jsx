import { siteConfig, mailto } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import { PhoneIcon, MailIcon } from './Icons'

export default function Hero() {
  const { person, hero, headshot, phones, brokerage } = siteConfig
  const cell = phones[0]
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            {person.title} <span aria-hidden="true">|</span> DRE# {person.dre}
          </p>
          <h1 id="hero-title">{person.name}</h1>
          <p className="hero-lead">{hero.headline}</p>
          <p className="hero-sub">
            {brokerage.plainName} · {person.languages.join(' & ')}
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href={`tel:${cell.tel}`}>
              <PhoneIcon /> Call {cell.display}
            </a>
            <a className="btn btn-outline" href={mailto('Website inquiry for Jenny Morales')}>
              <MailIcon /> Email Jenny
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <div className="photo-frame">
            <img
              src={headshot.src720}
              srcSet={`${headshot.src480} 480w, ${headshot.src720} 720w`}
              sizes="(min-width: 900px) 420px, (min-width: 600px) 360px, 80vw"
              width={headshot.width}
              height={headshot.height}
              alt={headshot.alt}
              fetchpriority="high"
              decoding="async"
            />
            {headshot.placeholder && <PlaceholderBadge className="photo-badge">Temporary photo</PlaceholderBadge>}
          </div>
        </figure>
      </div>
    </section>
  )
}
