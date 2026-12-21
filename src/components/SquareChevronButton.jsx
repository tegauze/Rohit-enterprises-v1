import './SquareChevronButton.css';

/**
 * 44px square teal chevron button used for sliders / next-prev controls.
 */
export default function SquareChevronButton({
  direction = 'right',
  onClick,
  ariaLabel,
  className = '',
  type = 'button',
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`square-chevron-btn ${className}`.trim()}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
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
        style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  );
}
