import { useState } from 'react';
import ActionPill from '../components/ActionPill';
import ResourceCard from '../components/ResourceCard';
import StructuralDivider from '../components/StructuralDivider';
import UpdatesRail from '../components/UpdatesRail';
import { useQuote } from '../context/QuoteContext';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  FAQS,
  RESOURCE_CARDS,
  STANDARDS_TABLE,
} from '../data/siteConfig';
import { EXPORT_DOCUMENTS } from '../data/resources';
import './Resources.css';

function FaqIcon() {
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
      <path className="faq-item__icon-vertical" d="M12 5v14" />
    </svg>
  );
}

export default function Resources() {
  const [openIndex, setOpenIndex] = useState(0);
  const { openDrawer } = useQuote();
  useScrollReveal();

  return (
    <>
      <section className="page-hero resources-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <p className="eyebrow">Resources</p>
            <h1>Standards, export documents, and buyer answers in one place.</h1>
            <p>
              Use these reference tables and checklists while preparing a bulk
              enquiry, or open your quote list to start building a SKU schedule.
            </p>
          </div>
          <ActionPill variant="primary" to="/contact">
            Request Bulk Quote
          </ActionPill>
        </div>
      </section>

      {/* Resource cards */}
      <section className="section resources-cards" aria-labelledby="resource-cards-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">Buyer tools</p>
              <h2 id="resource-cards-title">Practical references for spec and supply.</h2>
              <p>
                Jump to a standard, run through export paperwork, or open your saved
                quote list before contacting our team.
              </p>
            </div>
          </div>

          <div className="resources-cards__grid" data-reveal>
            {RESOURCE_CARDS.map((card) => (
              <ResourceCard
                key={card.title}
                title={card.title}
                subtitle={card.subtitle}
                meta={card.meta}
                variant={card.variant}
                href={card.href}
                onClick={card.onClick === 'openQuote' ? openDrawer : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <StructuralDivider />

      {/* Standards reference table */}
      <section
        id="standards-table"
        className="section section--grey resources-standards anchor-target"
        aria-labelledby="standards-title"
      >
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">Standards reference</p>
              <h2 id="standards-title">Standards referenced across our product range.</h2>
              <p>
                Product construction and testing are confirmed against the buyer
                specification at enquiry and sampling. The table below shows where each
                referenced standard applies.
              </p>
            </div>
          </div>

          <div
            className="table-scroll"
            role="region"
            aria-label="Standards reference table"
            tabIndex={0}
            data-reveal
          >
            <table className="spec-table standards-table">
              <caption className="sr-only">
                Referenced Indian and European standards with scope and product mapping
              </caption>
              <thead>
                <tr>
                  <th scope="col">Standard</th>
                  <th scope="col">Scope</th>
                  <th scope="col">Applied to</th>
                  <th scope="col">Buyer note</th>
                </tr>
              </thead>
              <tbody>
                {STANDARDS_TABLE.map((row) => (
                  <tr key={row.code}>
                    <th scope="row">
                      <span className="standards-table__code">{row.code}</span>
                    </th>
                    <td>{row.scope}</td>
                    <td>{row.products}</td>
                    <td className="standards-table__note">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Export documentation table */}
      <section
        id="export-checklist"
        className="section resources-export anchor-target"
        aria-labelledby="export-title"
      >
        <div className="container resources-export__grid">
          <div className="resources-export__intro" data-reveal>
            <p className="eyebrow">Export documentation</p>
            <h2 id="export-title">Documents aligned before dispatch.</h2>
            <p>
              Align these records with your buyer, freight forwarder, and destination
              port before shipment from Tuticorin or Chennai. Issuing parties are
              indicative and confirmed per shipment.
            </p>
            <div className="resources-export__callout">
              <span>Dispatch terms</span>
              <strong>EXW Rajapalayam · FOB Tuticorin &amp; Chennai</strong>
            </div>
            <ActionPill variant="primary" to="/contact">
              Send Shipping Details
            </ActionPill>
          </div>

          <div
            className="table-scroll export-table-wrap"
            role="region"
            aria-label="Export documentation table"
            tabIndex={0}
            data-reveal
          >
            <table className="spec-table export-table">
              <caption className="sr-only">
                Export documents, issuing party, and purpose for dispatch from
                Tuticorin or Chennai
              </caption>
              <thead>
                <tr>
                  <th scope="col">No.</th>
                  <th scope="col">Document</th>
                  <th scope="col">Issued By</th>
                  <th scope="col">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {EXPORT_DOCUMENTS.map((doc, index) => (
                  <tr key={doc.document}>
                    <td className="export-table__num">
                      {String(index + 1).padStart(2, '0')}
                    </td>
                    <th scope="row" className="export-table__doc">
                      {doc.document}
                    </th>
                    <td className="export-table__issuer">{doc.issuedBy}</td>
                    <td className="export-table__purpose">{doc.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section
        id="resources-faq"
        className="section section--grey resources-faq anchor-target"
        aria-labelledby="faq-title"
      >
        <div className="container">
          <div className="resources-faq__head" data-reveal>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">Questions buyers ask before sampling.</h2>
            <p>
              MOQs, X-ray detectable options, private label, ports, and documentation —
              the short answers are below.
            </p>
          </div>

          <div className="faq-list" data-reveal>
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-trigger-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
                  key={faq.question}
                >
                  <h3 className="faq-item__heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <FaqIcon />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-item__panel"
                    hidden={!isOpen}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <UpdatesRail />
    </>
  );
}
