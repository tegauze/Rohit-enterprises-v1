import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import { BRAND, CONTACT } from '../data/siteConfig';
import './Policy.css';

const POLICY_SECTIONS = [
  { id: 'privacy', number: '01', railLabel: 'Privacy', title: 'Privacy notice' },
  { id: 'terms', number: '02', railLabel: 'Terms of supply', title: 'Terms of supply' },
  { id: 'cookies', number: '03', railLabel: 'Cookies & storage', title: 'Cookies and browser storage' },
];

const VALID_SECTION_IDS = new Set(POLICY_SECTIONS.map((section) => section.id));

function initialSection(hash) {
  const id = hash.replace(/^#/, '');
  return VALID_SECTION_IDS.has(id) ? id : 'privacy';
}

export default function Policy() {
  const { hash } = useLocation();
  const [activeSection, setActiveSection] = useState(() => initialSection(hash));

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (VALID_SECTION_IDS.has(id)) setActiveSection(id);
  }, [hash]);

  useEffect(() => {
    const sections = POLICY_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter(Boolean);
    if (!sections.length) return undefined;

    let frame = null;

    function syncActiveSection() {
      frame = null;
      const offset = window.innerWidth < 900 ? 150 : 132;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top - offset <= 0) {
          current = section.id;
        }
      });
      setActiveSection(current);
    }

    function handleScroll() {
      if (!frame) frame = window.requestAnimationFrame(syncActiveSection);
    }

    syncActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <>
      <section className="page-hero policy-hero" aria-labelledby="policy-title">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <p className="eyebrow">Policies &amp; disclosures</p>
            <h1 id="policy-title">Privacy, trading terms, and cookies — stated plainly.</h1>
            <p>
              How this website handles your quote list, how email enquiries are routed
              through Zoho Mail, and the commercial basis for quotations and bulk supply
              from Rajapalayam.
            </p>
          </div>
          <ActionPill variant="primary" to="/contact">
            Contact / Enquiry
          </ActionPill>
        </div>
      </section>

      <section className="section policy-body" aria-label="Rohit Enterprises policies">
        <div className="container policy-layout">
          <aside className="policy-rail" aria-label="Policy sections">
            <div className="policy-rail__inner">
              <p className="policy-rail__label">On this page</p>
              <nav className="policy-rail__nav" aria-label="Jump to policy section">
                {POLICY_SECTIONS.map((section) => {
                  const active = activeSection === section.id;
                  return (
                    <Link
                      key={section.id}
                      to={`/policy#${section.id}`}
                      className={`policy-rail__link${
                        active ? ' policy-rail__link--active' : ''
                      }`}
                      aria-current={active ? 'location' : undefined}
                    >
                      <span className="policy-rail__num" aria-hidden="true">
                        {section.number}
                      </span>
                      <span>{section.railLabel}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="policy-rail__contact">
                <p className="policy-rail__label">Policy questions</p>
                <a
                  className="policy-rail__email"
                  href={`mailto:${CONTACT.emails.info}`}
                >
                  {CONTACT.emails.info}
                </a>
                <span className="policy-rail__meta">
                  Zoho Mail · {BRAND.domain}
                </span>
              </div>
            </div>
          </aside>

          <div className="policy-sections">
            <section
              id="privacy"
              className="policy-section"
              aria-labelledby="privacy-title"
            >
              <header className="policy-section__head">
                <span className="policy-section__index" aria-hidden="true">
                  01
                </span>
                <p className="eyebrow">Privacy</p>
                <h2 id="privacy-title">Privacy notice</h2>
              </header>

              <p className="policy-section__lede">
                Rohit Enterprises collects only the information needed to answer a
                medical-textile enquiry. This website does not run a user-account system
                or a server-side enquiry database.
              </p>

              <dl className="policy-facts">
                <div className="policy-fact">
                  <dt>Quote list — stays in your browser</dt>
                  <dd>
                    When you add SKUs to the Quote List, the selected products, variants,
                    packing units, and quantities are saved in your browser&apos;s{' '}
                    <code>localStorage</code> under the key{' '}
                    <code>rohit_quote_cart_v1</code>. They are not sent to us or to any
                    third party, and they remain on your device until you remove them or
                    clear your browser data.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Enquiries — sent from your own email app</dt>
                  <dd>
                    The contact form and email links prepare a message and open your
                    email client; nothing is submitted to this website, and sending is
                    always your choice. Messages are routed through Zoho Mail for{' '}
                    {BRAND.domain}:{' '}
                    <a href={`mailto:${CONTACT.emails.work}`}>
                      {CONTACT.emails.work}
                    </a>{' '}
                    for quotations and sampling,{' '}
                    <a href={`mailto:${CONTACT.emails.info}`}>
                      {CONTACT.emails.info}
                    </a>{' '}
                    for general enquiries, and{' '}
                    <a href={`mailto:${CONTACT.emails.hr}`}>{CONTACT.emails.hr}</a> for
                    careers.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>What we do with enquiry details</dt>
                  <dd>
                    When you email us, we receive the details you choose to include —
                    such as your name, organisation, contact details, SKU requirements,
                    quantities, and destination port. We use them only to respond,
                    prepare quotations or samples, and manage the resulting order. We do
                    not sell or rent your details.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Retention and your choices</dt>
                  <dd>
                    Quote-related correspondence is kept only as long as needed to
                    support your enquiry and any order, or as required for tax, export,
                    and accounting records. To ask for a copy, correction, or deletion
                    of correspondence, email{' '}
                    <a href={`mailto:${CONTACT.emails.info}`}>
                      {CONTACT.emails.info}
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </section>

            <section
              id="terms"
              className="policy-section"
              aria-labelledby="terms-title"
            >
              <header className="policy-section__head">
                <span className="policy-section__index" aria-hidden="true">
                  02
                </span>
                <p className="eyebrow">Terms</p>
                <h2 id="terms-title">Terms of supply and quotations</h2>
              </header>

              <p className="policy-section__lede">
                The summary below covers the commercial points buyers ask about most.
                Each quotation and proforma invoice states the full terms for that
                order, and a signed agreement prevails where one exists.
              </p>

              <dl className="policy-facts">
                <div className="policy-fact">
                  <dt>Incoterms &amp; dispatch</dt>
                  <dd>
                    Quotations are issued EXW Rajapalayam or FOB Tuticorin and Chennai
                    unless another Incoterm is agreed in writing. Freight, insurance,
                    destination charges, and import duties are to the buyer&apos;s
                    account unless the quotation states otherwise.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>MOQ &amp; lead time</dt>
                  <dd>
                    Minimum order quantities and lead times depend on the product family,
                    ply or construction, packing format, and any private-label artwork.
                    Indicative MOQs and production windows are shown in the catalog and
                    confirmed in the quotation.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Sampling before bulk production</dt>
                  <dd>
                    Bulk production begins only after you approve the sample or written
                    specification — covering dimensions, ply, mesh or GSM, edge finish,
                    sterilization, packing, labels, and carton artwork. The approved
                    sample and specification are the reference for production and
                    inspection.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Specifications, tolerances &amp; packing</dt>
                  <dd>
                    Products are manufactured to the approved specification and the
                    standards referenced in the quotation. Normal trade tolerances apply
                    to bulk roll weights, lengths, and quantities unless a tighter
                    tolerance is agreed in writing. Export cartons, shipping marks, and
                    pallets follow the approved packing list.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Payment, title &amp; risk</dt>
                  <dd>
                    Payment terms, title, and risk transfer follow the proforma invoice,
                    the agreed Incoterm, and any order confirmation issued for your
                    shipment.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Governing law</dt>
                  <dd>
                    Unless the order documents state otherwise, supply contracts are
                    governed by the laws of India.
                  </dd>
                </div>
              </dl>

              <div className="policy-callout">
                <span>Quotation desk</span>
                <strong>
                  <a href={`mailto:${CONTACT.emails.work}`}>
                    {CONTACT.emails.work}
                  </a>
                </strong>
                <p>
                  Send SKUs, quantities, packing format, and destination port for
                  EXW Rajapalayam or FOB Tuticorin / Chennai pricing.
                </p>
              </div>
            </section>

            <section
              id="cookies"
              className="policy-section"
              aria-labelledby="cookies-title"
            >
              <header className="policy-section__head">
                <span className="policy-section__index" aria-hidden="true">
                  03
                </span>
                <p className="eyebrow">Cookies &amp; storage</p>
                <h2 id="cookies-title">Cookies and browser storage</h2>
              </header>

              <p className="policy-section__lede">
                This site does not use advertising cookies, third-party tracking pixels,
                or profile-building analytics. The only browser storage we rely on is
                the minimal technical storage strictly required for the Quote List
                drawer to work.
              </p>

              <dl className="policy-facts">
                <div className="policy-fact">
                  <dt>Storage key</dt>
                  <dd>
                    <code>rohit_quote_cart_v1</code>
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Type &amp; origin</dt>
                  <dd>
                    First-party <code>localStorage</code>, read only by this website on{' '}
                    {BRAND.domain}.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Purpose</dt>
                  <dd>
                    Remembers the SKUs, packing units, and quantities you add to the
                    Quote List so the drawer reflects your saved list when you return in
                    the same browser.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Duration</dt>
                  <dd>
                    Persists on your device until you remove items, empty the quote
                    list, or clear site data for this website in your browser settings.
                  </dd>
                </div>

                <div className="policy-fact">
                  <dt>Sharing</dt>
                  <dd>
                    None. This storage is not transmitted to our servers or shared with
                    third parties, and no cookie consent banner is needed because no
                    optional or third-party cookies are set.
                  </dd>
                </div>
              </dl>

              <p className="policy-section__note">
                You can clear the stored list at any time using the remove controls or
                the empty-list action in the Quote List drawer, or through your
                browser&apos;s site-data settings. If our storage practices change, this
                section will be updated before any new storage is introduced.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
