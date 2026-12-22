import { useState } from 'react';
import './ProductImageSlot.css';

/**
 * 4:3 product frame that renders verified photographs with object-fit: contain
 * (avoiding cropped white-background cutouts) and falls back directly to a
 * neutral typographic placeholder when no image is available — without issuing
 * failing network requests.
 */
export default function ProductImageSlot({
  image = null,
  slug,
  alt,
  className = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasImage = Boolean(image) && failedSrc !== image;
  const label = alt?.split(' — ')[0] || slug;

  return (
    <div
      className={`product-image-slot${
        hasImage ? ' product-image-slot--photo' : ' product-image-slot--placeholder'
      } ${className}`.trim()}
    >
      {hasImage ? (
        <img
          key={image}
          className="product-image-slot__img"
          src={image}
          alt={alt}
          width="250"
          height="332"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(image)}
        />
      ) : (
        <div
          className="product-image-slot__fallback"
          role="img"
          aria-label={`${label} — product photograph pending`}
        >
          <span className="product-image-slot__tag" aria-hidden="true">
            Photograph pending
          </span>
          <span className="product-image-slot__label" aria-hidden="true">
            {label}
          </span>
          <span className="product-image-slot__hint" aria-hidden="true">
            Verified product photo to be added
          </span>
        </div>
      )}
    </div>
  );
}
