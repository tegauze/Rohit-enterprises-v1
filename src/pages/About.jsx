import { Link } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import StructuralDivider from '../components/StructuralDivider';
import {
  BRAND,
  CONTACT,
  INFRASTRUCTURE_ROWS,
  REGULATORY_STATUS,
  TIMELINE,
  TOTAL_CATEGORIES,
  TOTAL_SKUS,
} from '../data/siteConfig';
import './About.css';

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <p className="eyebrow">About Rohit Enterprises</p>
            <h1>
              Medical textile manufacturing, rooted in Rajapalayam since{' '}
              {BRAND.founded}.
            </h1>
            <p>
              We are a Rajapalayam-based converter and supplier of absorbent cotton
              and medical textiles, serving hospitals, distributors, and private-label
              partners across gauze dressings, bandages, cotton wool, cotton balls,
              orthopaedic rolls, and custom procedure kits.
            </p>
          </div>
          <ActionPill variant="primary" to="/products">
            View Products
          </ActionPill>
        </div>
      </section>

      {/* Founding timeline */}
      <section className="section about-timeline" aria-labelledby="timeline-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="eyebrow">Our timeline</p>
              <h2 id="timeline-title">From a micro-enterprise to an export-ready converter.</h2>
              <p>
                Rohit Enterprises was founded in Rajapalayam with a focus on absorbent
                cotton and gauze converting. The enquiry range spans {TOTAL_CATEGORIES}{' '}
                product categories, confirmed against buyer specifications.
              </p>
            </div>
          </div>

          <ol className="timeline">
            {TIMELINE.map((item, index) => (
              <li className="timeline__item" key={item.year}>
                <span className="timeline__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="timeline__year">{item.year}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>

          <figure className="about-visual__large">
            <img
              src="/images/about-us-large.png"
              alt="Workers preparing and packing medical textile materials in a production setting"
              width="1175"
              height="331"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Production and packing processes in a medical textile setting.</figcaption>
          </figure>
        </div>
      </section>

      <StructuralDivider />

      {/* Infrastructure & quality */}
      <section className="section section--grey about-quality" aria-labelledby="quality-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="eyebrow">Infrastructure &amp; quality</p>
              <h2 id="quality-title">Checks at every converting stage.</h2>
              <p>
                Production follows the approved buyer specification from incoming
                materials through packing and final release. Each stage keeps a record
                so batch traceability is maintained to dispatch.
              </p>
            </div>
          </div>

          <div
            className="table-scroll"
            role="region"
            aria-label="Infrastructure and quality control table"
            tabIndex={0}
          >
            <table className="spec-table about-quality__table">
              <caption className="sr-only">
                Infrastructure areas, process controls, and quality evidence
              </caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Control</th>
                  <th scope="col">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {INFRASTRUCTURE_ROWS.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.area}</th>
                    <td>{row.control}</td>
                    <td>{row.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Regulatory / license placeholder */}
      <section className="section about-regulatory" aria-labelledby="regulatory-title">
        <div className="container about-regulatory__grid">
          <div className="about-regulatory__intro">
            <p className="eyebrow">Regulatory &amp; licenses</p>
            <h2 id="regulatory-title">Documentation provided on verification.</h2>
            <p>
              License numbers, registrations, and formal compliance certificates are
              shared directly with buyers once confirmed for the target product and
              market.
            </p>
          </div>

          <div className="regulatory-callout">
            <h3>{REGULATORY_STATUS.label}</h3>
            <p>{REGULATORY_STATUS.summary}</p>
            <p>{REGULATORY_STATUS.details}</p>
            <p className="regulatory-callout__note">
              Contact:{' '}
              <a href={`mailto:${CONTACT.emails.work}`} className="text-link">
                {CONTACT.emails.work}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section about-cta" aria-labelledby="about-cta-title">
        <div className="container">
          <div className="about-cta__panel">
            <div>
              <p className="eyebrow">Work with us</p>
              <h2 id="about-cta-title">Discuss your product requirement.</h2>
              <p>
                Share your target product, size or ply, packing format, quantity,
                and destination port so Rohit Enterprises can confirm the specification
                and available enquiry process.
              </p>
            </div>
            <div className="about-cta__actions">
              <ActionPill variant="primary" to="/contact">
                Request Bulk Quote
              </ActionPill>
              <Link to="/products" className="text-link about-cta__link">
                Compare {TOTAL_SKUS} SKUs
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
