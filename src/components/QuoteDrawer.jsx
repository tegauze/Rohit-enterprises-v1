import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';
import { CONTACT, HAS_VALID_WHATSAPP, WHATSAPP_NUMBER } from '../data/siteConfig';
import './QuoteDrawer.css';

function buildQuoteText(items) {
  const lines = [
    'Rohit Enterprises — Bulk Quote Request',
    '----------------------------------------',
    '',
  ];
  items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.productName}`);
    lines.push(`   SKU: ${item.sku}`);
    if (item.variant) lines.push(`   Variant: ${item.variant}`);
    if (item.packing) lines.push(`   Packing: ${item.packing}`);
    lines.push(`   Quantity: ${item.qty} × ${item.unit}`);
    lines.push('');
  });
  lines.push(
    'Please confirm unit pricing, lead time, packing details, and EXW / FOB options from Tuticorin or Chennai.',
  );
  lines.push('');
  lines.push('Sent from rohitenterprises.co quote list.');
  return lines.join('\n');
}

async function copyToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy below.
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

function Icon({ name }) {
  const paths = {
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </>
    ),
    close: (
      <>
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16" />
        <path d="M9 7V4h6v3" />
        <path d="m6 7 1 13h10l1-13" />
        <path d="M10 11v5" />
        <path d="M14 11v5" />
      </>
    ),
  };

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
      {paths[name]}
    </svg>
  );
}

export default function QuoteDrawer() {
  const {
    items,
    totalQuantity,
    isDrawerOpen,
    notice,
    announce,
    closeDrawer,
    removeItem,
    updateQty,
  } = useQuote();

  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    document.body.classList.add('quote-drawer-open');
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('quote-drawer-open');
      const previous = previousFocusRef.current;
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  const quoteText = buildQuoteText(items);
  const mailtoHref = `mailto:${CONTACT.emails.work}?subject=${encodeURIComponent(
    'Bulk quote request — Rohit Enterprises',
  )}&body=${encodeURIComponent(quoteText)}`;
  const whatsappHref = HAS_VALID_WHATSAPP
    ? `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
        quoteText,
      )}`
    : null;

  async function handleCopy() {
    const copied = await copyToClipboard(quoteText);
    announce(
      copied
        ? 'Quote list copied to clipboard.'
        : 'Copy did not work in this browser. Select the list text and copy it manually.',
    );
  }

  return (
    <>
      {notice ? (
        <div className="quote-toast" role="status" aria-live="polite">
          {notice.message}
        </div>
      ) : null}

      {isDrawerOpen ? (
        <>
          <button
            type="button"
            className="quote-drawer__backdrop"
            aria-label="Close quote list"
            tabIndex={-1}
            onClick={closeDrawer}
          />
          <aside
            ref={panelRef}
            className="quote-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-drawer-title"
          >
            <header className="quote-drawer__head">
              <div>
                <h2 id="quote-drawer-title" className="quote-drawer__title">
                  Quote list
                </h2>
                <p className="quote-drawer__count">
                  {items.length === 0
                    ? 'No SKUs added yet'
                    : `${items.length} ${items.length === 1 ? 'SKU' : 'SKUs'}, ${totalQuantity} ${
                        totalQuantity === 1 ? 'unit' : 'units'
                      }`}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="quote-drawer__close"
                onClick={closeDrawer}
                aria-label="Close quote list"
              >
                <Icon name="close" />
              </button>
            </header>

            <div className="quote-drawer__body">
              {items.length === 0 ? (
                <div className="quote-drawer__empty">
                  <span className="quote-drawer__empty-mark" aria-hidden="true">
                    <Icon name="copy" />
                  </span>
                  <h3>Your quote list is empty.</h3>
                  <p>
                    Add SKUs from the product catalog to prepare a bulk enquiry. Your
                    list stays in this browser until you clear it or send it.
                  </p>
                  <Link to="/products" className="quote-drawer__browse" onClick={closeDrawer}>
                    Browse products
                  </Link>
                </div>
              ) : (
                <ul className="quote-drawer__list">
                  {items.map((item) => (
                    <li key={item.key} className="quote-item">
                      <div className="quote-item__top">
                        <div>
                          <h3 className="quote-item__name">{item.productName}</h3>
                          <p className="quote-item__sku">SKU {item.sku}</p>
                        </div>
                        <button
                          type="button"
                          className="quote-item__remove"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.productName}, SKU ${item.sku}`}
                        >
                          <Icon name="trash" />
                        </button>
                      </div>
                      {item.variant ? (
                        <p className="quote-item__variant">{item.variant}</p>
                      ) : null}
                      {item.packing ? (
                        <p className="quote-item__packing">{item.packing}</p>
                      ) : null}
                      <div className="quote-item__foot">
                        <span className="quote-item__unit">
                          Unit: {item.unit}
                          {item.moqNote ? ` · ${item.moqNote}` : ''}
                        </span>
                        <div className="quote-stepper" role="group" aria-label={`Quantity for ${item.sku}`}>
                          <button
                            type="button"
                            className="quote-stepper__btn"
                            onClick={() => updateQty(item.key, item.qty - 1)}
                            disabled={item.qty <= 1}
                            aria-label={`Decrease quantity for ${item.sku}`}
                          >
                            −
                          </button>
                          <output className="quote-stepper__value" aria-label={`Quantity for ${item.sku}`}>
                            {item.qty}
                          </output>
                          <button
                            type="button"
                            className="quote-stepper__btn"
                            onClick={() => updateQty(item.key, item.qty + 1)}
                            disabled={item.qty >= 9999}
                            aria-label={`Increase quantity for ${item.sku}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <footer className="quote-drawer__foot">
                <p className="quote-drawer__note">
                  No prices are shown here. Send your list and our team will confirm
                  unit pricing, lead time, and shipping terms.
                </p>
                <div className="quote-drawer__actions">
                  <button
                    type="button"
                    className="drawer-action drawer-action--primary"
                    onClick={handleCopy}
                  >
                    <Icon name="copy" />
                    Copy Quote List
                  </button>
                  <a className="drawer-action" href={mailtoHref}>
                    <Icon name="mail" />
                    Send via Email
                  </a>
                  {whatsappHref ? (
                    <a
                      className="drawer-action"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="chat" />
                      Send via WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="drawer-action"
                      disabled
                      title="WhatsApp number pending confirmation"
                    >
                      <Icon name="chat" />
                      WhatsApp N/A
                    </button>
                  )}
                </div>
              </footer>
            ) : null}
          </aside>
        </>
      ) : null}
    </>
  );
}
