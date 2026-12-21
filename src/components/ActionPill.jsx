import { Link } from 'react-router-dom';
import './ActionPill.css';

function ChevronIcon({ direction = 'right' }) {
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
      style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/**
 * Shared rectangular Swiss action button.
 * variants: "primary" | "back" | "inverted"
 */
export default function ActionPill({
  variant = 'primary',
  to,
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const classes = ['action-pill', `action-pill--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  function renderInner() {
    if (variant === 'back') {
      return (
        <>
          <span className="action-pill__badge" aria-hidden="true">
            <ChevronIcon direction="left" />
          </span>
          <span className="action-pill__text">{children || 'Home'}</span>
        </>
      );
    }

    return (
      <>
        <span className="action-pill__text">{children}</span>
        <span className="action-pill__badge" aria-hidden="true">
          <ChevronIcon direction="right" />
        </span>
      </>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {renderInner()}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {renderInner()}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {renderInner()}
    </button>
  );
}
