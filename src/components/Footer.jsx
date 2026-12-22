import { Link } from 'react-router-dom';
import { BRAND, CONTACT, EXPORT_STRIP, FOOTER_LINKS } from '../data/siteConfig';
import './Footer.css';

export default function Footer() {
  const year = new Intl.DateTimeFormat('en-US', { year: 'numeric' }).format(new Date());

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo-link" aria-label="Rohit Enterprises home">
            <span className="site-footer__logo-pill">
              <img
                src="/images/brand-logo.png"
                alt="Rohit Enterprises"
                width="1695"
                height="1100"
                className="site-footer__logo"
              />
            </span>
          </Link>
          <p>
            Medical textile converting and B2B supply from Rajapalayam, Tamil
            Nadu. Gauze, cotton, bandages, procedure kits, and private-label programs
            since {BRAND.founded}.
          </p>
          <p className="site-footer__domain">{BRAND.domain}</p>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Sitemap</h2>
          <ul className="site-footer__list">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="site-footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Export & HSN</h2>
          <ul className="site-footer__list site-footer__list--plain">
            <li>HSN {BRAND.hsn} — medical dressings &amp; absorbent cotton</li>
            {EXPORT_STRIP.slice(1, 3).map((item) => (
              <li key={item.label}>{item.label}</li>
            ))}
            <li>Export docs: invoice, packing list, COO</li>
            <li>Private label &amp; OEM packing</li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">Contact</h2>
          <address className="site-footer__address">
            {CONTACT.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul className="site-footer__list site-footer__contact">
            <li>
              <a className="site-footer__link" href={`mailto:${CONTACT.emails.work}`}>
                {CONTACT.emails.work}
              </a>{' '}
              <span className="site-footer__role">quotes</span>
            </li>
            <li>
              <a className="site-footer__link" href={`mailto:${CONTACT.emails.info}`}>
                {CONTACT.emails.info}
              </a>{' '}
              <span className="site-footer__role">general</span>
            </li>
            <li>
              <a className="site-footer__link" href={`mailto:${CONTACT.emails.hr}`}>
                {CONTACT.emails.hr}
              </a>{' '}
              <span className="site-footer__role">careers</span>
            </li>
            <li className="site-footer__phone">
              Phone: {CONTACT.phoneDisplay}
            </li>
          </ul>
          <p className="site-footer__routing">
            Mail routing via Zoho Mail for {BRAND.domain}.
          </p>
        </div>
      </div>

      <div className="container site-footer__base">
        <p>
          © {year} {BRAND.name}. All rights reserved.
        </p>
        <nav className="site-footer__legal" aria-label="Legal policies">
          <Link to="/policy#privacy" className="site-footer__legal-link">
            Privacy
          </Link>
          <Link to="/policy#terms" className="site-footer__legal-link">
            Terms
          </Link>
          <Link to="/policy#cookies" className="site-footer__legal-link">
            Cookies
          </Link>
        </nav>
        <p className="site-footer__location">
          Rajapalayam, Virudhunagar, Tamil Nadu 626117, India
        </p>
      </div>
    </footer>
  );
}
