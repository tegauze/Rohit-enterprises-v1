import { useState } from 'react';
import { Link } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import { useQuote } from '../context/QuoteContext';
import { BRAND, CONTACT, ENQUIRY_CATEGORIES } from '../data/siteConfig';
import './Contact.css';

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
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

function ChevronDownIcon() {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MailIcon() {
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
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function getRouting(category) {
  if (category === 'Careers') {
    return { email: CONTACT.emails.hr, label: 'careers' };
  }
  if (category === 'General enquiry') {
    return { email: CONTACT.emails.info, label: 'general enquiries' };
  }
  return { email: CONTACT.emails.work, label: 'quotes and sampling' };
}

export default function Contact() {
  const { items, totalQuantity, openDrawer } = useQuote();
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    category: ENQUIRY_CATEGORIES[0],
    message: '',
  });
  const [status, setStatus] = useState('');

  function updateField(field) {
    return (event) => {
      const { value } = event.target;
      setForm((previous) => ({ ...previous, [field]: value }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const organisation = form.organisation.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus(
        'Please complete your name, work email, and enquiry details before sending.',
      );
      return;
    }

    const routing = getRouting(form.category);
    const subject = `${form.category} — ${name}${organisation ? ` (${organisation})` : ''}`;
    const bodyLines = [
      `Name: ${name}`,
      organisation ? `Organisation: ${organisation}` : null,
      `Work email: ${email}`,
      phone ? `Phone / WhatsApp: ${phone}` : null,
      `Enquiry category: ${form.category}`,
      '',
      'Enquiry details:',
      message,
      '',
      `Routed to ${routing.label} (${routing.email}) via ${BRAND.domain}.`,
    ].filter((line) => line !== null);

    const mailto = `mailto:${routing.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setStatus(
      `Opening your email app to send this to ${routing.email} (${routing.label}). If nothing opens, please email that address directly.`,
    );
    window.location.href = mailto;
  }

  return (
    <>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="container contact-hero__grid">
          <div className="contact-hero__copy">
            <p className="eyebrow">Contact &amp; bulk enquiries</p>
            <h1 id="contact-title">Let’s specify your next medical textile order.</h1>
            <p className="contact-hero__lede">
              Send sizes, ply, packing, quantities, and your destination port. Our team
              confirms sampling, private-label artwork, and bulk pricing from Rajapalayam.
            </p>
            <div className="contact-hero__actions">
              <ActionPill variant="back" to="/">
                Home
              </ActionPill>
              <p className="contact-hero__assist">
                Prefer to start from a list?{' '}
                <Link to="/products" className="text-link">
                  Browse products
                </Link>
              </p>
            </div>
          </div>

          <div className="contact-hero__panel">
            <div className="contact-badge">
              <span className="contact-badge__label">Address</span>
              <address className="contact-badge__address">
                37, Ashok Talkies Road
                <br />
                Rajapalayam, Virudhunagar
                <br />
                Tamil Nadu 626117, India
              </address>
            </div>

            <div className="contact-badge">
              <span className="contact-badge__label">General Inquiries</span>
              <a className="contact-badge__link" href={`mailto:${CONTACT.emails.info}`}>
                {CONTACT.emails.info}
              </a>
              <span className="contact-badge__sub">
                Quote team:{' '}
                <a href={`mailto:${CONTACT.emails.work}`}>{CONTACT.emails.work}</a>
              </span>
            </div>

            <div className="contact-badge">
              <span className="contact-badge__label">Careers</span>
              <a className="contact-badge__link" href={`mailto:${CONTACT.emails.hr}`}>
                {CONTACT.emails.hr}
              </a>
              <span className="contact-badge__sub">
                Phone / WhatsApp: {CONTACT.phone}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--grey contact-body" aria-labelledby="enquiry-title">
        <div className="container contact-body__grid">
          <div className="contact-form">
            <div className="contact-form__head">
              <p className="eyebrow">Enquiry form</p>
              <h2 id="enquiry-title">Tell us what you need quoted.</h2>
              <p>
                Required fields are marked with an asterisk. Submitting opens your email
                app with a pre-filled message addressed to the right team.
              </p>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
              aria-describedby="enquiry-routing-note"
            >
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-name">
                    Full name <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={updateField('name')}
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-organisation">Organisation / hospital</label>
                  <input
                    id="enquiry-organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    value={form.organisation}
                    onChange={updateField('organisation')}
                    placeholder="Company or facility name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-email">
                    Work email <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={form.email}
                    onChange={updateField('email')}
                    placeholder="you@company.com"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-phone">Phone / WhatsApp</label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={updateField('phone')}
                    placeholder="Country code and number"
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-category">Enquiry category</label>
                <div className="select-wrap">
                  <select
                    id="enquiry-category"
                    name="category"
                    value={form.category}
                    onChange={updateField('category')}
                    required
                  >
                    {ENQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <span className="select-wrap__icon" aria-hidden="true">
                    <ChevronDownIcon />
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message">
                  SKUs, quantities, packing &amp; destination port{' '}
                  <span className="form-required" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows="6"
                  required
                  value={form.message}
                  onChange={updateField('message')}
                  placeholder="e.g. RG-GP-1010-08 — 5,000 boxes; RG-GS-075075-12 — 2,000 cases; private-label pouches; FOB Tuticorin."
                  aria-describedby="enquiry-message-hint"
                />
                <p className="form-hint" id="enquiry-message-hint">
                  Include sizes, ply, packing format, quantity, and target port for a
                  faster quotation.
                </p>
              </div>

              <div className="enquiry-form__submit">
                <ActionPill variant="primary" type="submit">
                  Send Enquiry
                </ActionPill>
                <p className="enquiry-form__privacy">
                  Opens your email app. Nothing is stored on this site.
                </p>
              </div>

              <p className="enquiry-form__status" role="status" aria-live="polite">
                {status}
              </p>
            </form>
          </div>

          <aside className="contact-side" aria-label="Mail routing and quote list">
            <div className="contact-side__card">
              <span className="contact-side__icon" aria-hidden="true">
                <MailIcon />
              </span>
              <h3>Zoho Mail routing</h3>
              <p id="enquiry-routing-note">{CONTACT.mailRoutingNote}</p>
              <ul className="routing-list">
                <li>
                  <span>Quotes &amp; sampling</span>
                  <a href={`mailto:${CONTACT.emails.work}`}>{CONTACT.emails.work}</a>
                </li>
                <li>
                  <span>General enquiries</span>
                  <a href={`mailto:${CONTACT.emails.info}`}>{CONTACT.emails.info}</a>
                </li>
                <li>
                  <span>Careers</span>
                  <a href={`mailto:${CONTACT.emails.hr}`}>{CONTACT.emails.hr}</a>
                </li>
              </ul>
              <p className="contact-side__phone">
                Phone / WhatsApp: <strong>{CONTACT.phone}</strong>
              </p>
            </div>

            <div className="contact-side__card contact-side__card--quote">
              <h3>Your quote list</h3>
              {items.length > 0 ? (
                <>
                  <p>
                    {items.length} {items.length === 1 ? 'SKU' : 'SKUs'} ·{' '}
                    {totalQuantity} {totalQuantity === 1 ? 'unit' : 'units'} saved in
                    this browser. Open the list to copy it or send it by email or
                    WhatsApp.
                  </p>
                  <button
                    type="button"
                    className="contact-quote-link"
                    onClick={openDrawer}
                  >
                    Open Quote List
                    <ArrowRightIcon />
                  </button>
                </>
              ) : (
                <>
                  <p>
                    No SKUs added yet. Build a list from the catalog and send it as one
                    enquiry.
                  </p>
                  <Link to="/products" className="text-link contact-quote-link">
                    Browse the catalog
                    <ArrowRightIcon />
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
