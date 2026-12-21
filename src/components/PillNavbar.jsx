import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ActionPill from './ActionPill';
import { useQuote } from '../context/QuoteContext';
import './PillNavbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/resources', label: 'Resources' },
];

function QuoteIcon() {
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
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

export default function PillNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalQuantity, openDrawer } = useQuote();

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const quoteLabel = totalQuantity
    ? `Open quote list, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`
    : 'Open quote list, empty';

  return (
    <header className="pill-navbar-wrap">
      <div className="pill-navbar">
        <Link to="/" className="pill-navbar__brand" aria-label="Rohit Enterprises home">
          <span className="pill-navbar__logo-pill">
            <img
              src="/images/brand-logo.png"
              alt="Rohit Enterprises"
              width="1695"
              height="1100"
              className="pill-navbar__logo"
            />
          </span>
        </Link>

        <nav className="pill-navbar__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `pill-navbar__link${isActive ? ' pill-navbar__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="pill-navbar__actions">
          <button
            type="button"
            className="pill-navbar__quote-btn"
            onClick={openDrawer}
            aria-label={quoteLabel}
          >
            <QuoteIcon />
            {totalQuantity > 0 ? (
              <span className="pill-navbar__quote-count" aria-hidden="true">
                {totalQuantity > 99 ? '99+' : totalQuantity}
              </span>
            ) : null}
          </button>

          <div className="pill-navbar__cta">
            <ActionPill variant="inverted" to="/contact">
              Get in Touch
            </ActionPill>
          </div>

          <button
            type="button"
            className="pill-navbar__menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="pill-navbar-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {menuOpen ? (
          <div id="pill-navbar-mobile-menu" className="pill-navbar__mobile">
            <nav className="pill-navbar__mobile-links" aria-label="Mobile primary">
              {NAV_LINKS.map((link, index) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `pill-navbar__mobile-link${
                      isActive ? ' pill-navbar__mobile-link--active' : ''
                    }`
                  }
                  style={{ '--menu-index': index }}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="pill-navbar__mobile-cta">
              <ActionPill
                variant="primary"
                to="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Get in Touch
              </ActionPill>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
