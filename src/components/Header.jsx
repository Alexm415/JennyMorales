import { useState } from 'react'
import { siteConfig } from '../siteConfig'

const links = [
  ['about', 'About'],
  ['services', 'Services'],
  ['areas', 'Areas'],
  ['listings', 'Listings'],
  ['testimonials', 'Reviews'],
  ['contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const cell = siteConfig.phones[0]
  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="wordmark" href="#top" onClick={close}>
          <span className="wordmark-name">{siteConfig.person.name}</span>
          <span className="wordmark-sub">{siteConfig.person.title}</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary nav-cta" href={`tel:${cell.tel}`} onClick={close}>
            Call {cell.display}
          </a>
        </nav>
      </div>
    </header>
  )
}
