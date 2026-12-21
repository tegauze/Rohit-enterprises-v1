import './ResourceCard.css';

export default function ResourceCard({
  title,
  subtitle,
  meta,
  variant = 'blue',
  href,
  onClick,
}) {
  const className = `resource-card resource-card--${variant}`;

  const content = (
    <>
      <div className="resource-card__top">
        <h3 className="resource-card__title">{title}</h3>
        <p className="resource-card__subtitle">{subtitle}</p>
      </div>
      <div className="resource-card__bottom">
        <span className="resource-card__arrow" aria-hidden="true">
          ↗
        </span>
        {meta ? <span className="resource-card__meta">{meta}</span> : null}
      </div>
    </>
  );

  if (href) {
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
