import { useState } from 'react';
import './ProductImageSlot.css';

/**
 * 4:3 rectangular product frame with object-fit: cover photography and a
 * calm, purely typographic fallback when the image file is unavailable.
 */
export default function ProductImageSlot({ slug, alt, className = '' }) {
  const src = `/images/product-${slug}.jpg`;
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = failedSrc === src;
  const label = alt?.split(' — ')[0] || slug;

  return (
    <div className={`product-image-slot ${className}`.trim()}>
      {failed ? (
        <div className="product-image-slot__fallback" role="img" aria-label={alt}>
          <span className="product-image-slot__tag" aria-hidden="true">
            Product frame · 4:3
          </span>
          <span className="product-image-slot__label" aria-hidden="true">
            {label}
          </span>
          <code className="product-image-slot__path" aria-hidden="true">
            /images/product-{slug}.jpg
          </code>
        </div>
      ) : (
        <img
          key={src}
          className="product-image-slot__img"
          src={src}
          alt={alt}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
        />
      )}
    </div>
  );
}
