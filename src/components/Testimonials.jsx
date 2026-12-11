import { siteConfig } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import { QuoteIcon } from './Icons'

export default function Testimonials() {
  const { testimonials } = siteConfig
  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <p className="kicker">Testimonials</p>
        <h2 id="testimonials-title">Client testimonials</h2>
        <p className="lead">{testimonials.intro}</p>
        <ul className="card-grid two">
          {testimonials.cards.map((c, i) => (
            <li key={c.id} className="card quote-card">
              <QuoteIcon className="quote-mark" width={32} height={32} />
              <PlaceholderBadge>Placeholder</PlaceholderBadge>
              <p className="dim">Testimonial {i + 1}: client quote to be added.</p>
              <p className="dim small">Client name and neighborhood to be added.</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
