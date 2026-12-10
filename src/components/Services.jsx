import { siteConfig } from '../siteConfig'
import { serviceIcons } from './Icons'

export default function Services() {
  return (
    <section id="services" className="section section-alt" aria-labelledby="services-title">
      <div className="container">
        <p className="kicker">Services</p>
        <h2 id="services-title">How I can help</h2>
        <ul className="card-grid">
          {siteConfig.services.map((s) => {
            const Icon = serviceIcons[s.icon]
            return (
              <li key={s.id} className="card service-card">
                <span className="icon-wrap">
                  <Icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
