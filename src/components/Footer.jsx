import { siteConfig } from '../siteConfig'

export default function Footer() {
  const { person, brokerage, equalHousing, phones, email } = siteConfig
  const a = brokerage.address
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{person.name}</p>
          <p>
            {person.title} <span aria-hidden="true">|</span> DRE# {person.dre}
          </p>
          <p>
            <a href={`tel:${phones[0].tel}`}>{phones[0].display}</a> cell ·{' '}
            <a href={`tel:${phones[1].tel}`}>{phones[1].display}</a> office
          </p>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
        <div>
          <p className="footer-name">{brokerage.name}</p>
          <p>DRE# {brokerage.brokerDre}</p>
          <address>
            {a.line1}
            <br />
            {a.city}, {a.state} {a.zip}
          </address>
          <p>{brokerage.independentLine}</p>
        </div>
      </div>
      <div className="container footer-legal">
        <p>{equalHousing}.</p>
        <p>
          © {new Date().getFullYear()} {person.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
