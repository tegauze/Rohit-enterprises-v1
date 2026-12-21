import './StructuralDivider.css';

/**
 * Full-width ribbon divider with terminal marker blocks on each edge.
 */
export default function StructuralDivider({ className = '' }) {
  return (
    <div className={`structural-divider ${className}`.trim()} aria-hidden="true">
      <span className="structural-divider__marker structural-divider__marker--left" />
      <span className="structural-divider__marker structural-divider__marker--right" />
    </div>
  );
}
