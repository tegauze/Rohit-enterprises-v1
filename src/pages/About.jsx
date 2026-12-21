import { Link } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import StructuralDivider from '../components/StructuralDivider';
import {
  BRAND,
  INFRASTRUCTURE_ROWS,
  REGULATORY_PLACEHOLDER,
  TIMELINE,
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
              We are a Rajapalayam-based converter and exporter of absorbent cotton
              and medical textiles, supplying hospitals, distributors, and private-label
              partners with gauze, bandages, cotton wool, jumbo rolls, and procedure kits.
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
                Rohit Enterprises was founded with a focus on absorbent cotton and
                gauze converting. The range now spans eight medical textile categories
                backed by buyer-specification sampling and export packing.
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
            <h2 id="regulatory-title">Verified compliance details go here.</h2>
            <p>
              License numbers, registrations, and formal compliance statements are
              intentionally left as placeholders until the verified records are supplied
              by the company.
            </p>
          </div>

          <div className="regulatory-callout">
            <h3>{REGULATORY_PLACEHOLDER.label}</h3>
            {REGULATORY_PLACEHOLDER.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 36)}>{paragraph}</p>
            ))}
            <p className="regulatory-callout__note">
              Internal note: Replace this Lorem Ipsum block with verified license and
              regulatory details before publication.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-cta" aria-labelledby="about-cta-title">
        <div className="container">
          <div className="about-cta__panel">
            <div>
              <p className="eyebrow">Work with us</p>
              <h2 id="about-cta-title">Review the range, then send your specification.</h2>
              <p>
                Compare primary SKUs across all eight categories or share your sizes,
                ply, packing, and destination port for a bulk quotation.
              </p>
            </div>
            <div className="about-cta__actions">
              <ActionPill variant="primary" to="/contact">
                Request Bulk Quote
              </ActionPill>
              <Link to="/products" className="text-link about-cta__link">
                Compare 22 SKUs
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
