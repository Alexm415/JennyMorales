import { useState } from 'react'
import { siteConfig, mailto } from '../siteConfig'
import PlaceholderBadge from './PlaceholderBadge'
import { PhoneIcon, MailIcon, PinIcon, GlobeIcon } from './Icons'

export default function Contact() {
  const { phones, email, brokerage, person, form } = siteConfig
  const [status, setStatus] = useState('')
  const a = brokerage.address
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${a.line1}, ${a.city}, ${a.state} ${a.zip}`,
  )}`

  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      f.get('phone') ? `Phone: ${f.get('phone')}` : null,
      `Interested in: ${f.get('interest')}`,
      '',
      f.get('message'),
    ]
      .filter((l) => l !== null)
      .join('\n')
    setStatus('Opening your email app with your message. If nothing opens, email jennymorales@kw.com directly.')
    window.location.href = mailto(form.subject, body)
  }

  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <p className="kicker">Contact</p>
          <h2 id="contact-title">Let’s talk</h2>
          <p className="lead">Call or email Jenny, or send a note with the form.</p>
          <ul className="contact-list">
            {phones.map((p) => (
              <li key={p.tel}>
                <PhoneIcon />
                <div>
                  <span className="contact-label">{p.label}</span>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </div>
              </li>
            ))}
            <li>
              <MailIcon />
              <div>
                <span className="contact-label">Email</span>
                <a href={mailto()}>{email}</a>
              </div>
            </li>
            <li>
              <GlobeIcon />
              <div>
                <span className="contact-label">Website</span>
                <a href={person.website.href} rel="noopener noreferrer" target="_blank">
                  {person.website.display}
                </a>
              </div>
            </li>
            <li>
              <PinIcon />
              <div>
                <span className="contact-label">Office</span>
                <a href={mapHref} rel="noopener noreferrer" target="_blank">
                  {a.line1}
                  <br />
                  {a.city}, {a.state} {a.zip}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <form
          className="card contact-form"
          onSubmit={onSubmit}
          action={`mailto:${email}`}
          method="post"
          encType="text/plain"
        >
          <h3>Send a message</h3>
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Phone <span className="opt">(optional)</span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label>
            I’m interested in
            <select name="interest" defaultValue={form.interests[0]}>
              {form.interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>
          <button className="btn btn-primary" type="submit">
            Send by email
          </button>
          <p className="form-note" role="status" aria-live="polite">
            {status || (
              <>
                <PlaceholderBadge>No backend yet</PlaceholderBadge> This form opens your email app with the message
                filled in.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
