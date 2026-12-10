import { siteConfig, mailto } from '../siteConfig'
import { PhoneIcon, MailIcon } from './Icons'

// Mobile-only call/email bar pinned to the bottom of the screen.
export default function StickyBar() {
  const cell = siteConfig.phones[0]
  return (
    <div className="sticky-bar" role="region" aria-label="Quick contact">
      <a className="btn btn-primary" href={`tel:${cell.tel}`}>
        <PhoneIcon /> Call
      </a>
      <a className="btn btn-outline" href={mailto('Website inquiry for Jenny Morales')}>
        <MailIcon /> Email
      </a>
    </div>
  )
}
