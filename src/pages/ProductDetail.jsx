import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import ProductImageSlot from '../components/ProductImageSlot';
import { useQuote } from '../context/QuoteContext';
import {
  CONTACT,
  PRODUCTS,
  PRODUCT_BY_SLUG,
} from '../data/siteConfig';
import { TECHNICAL_SPEC_FIELDS, getTechnicalSpecs } from '../data/products';
import NotFound from './NotFound';
import './ProductDetail.css';

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function SkuRow({ product, sku, onAdd }) {
  const [qty, setQty] = useState(1);

  return (
    <tr>
      <th scope="row">
        <code className="product-detail__code">{sku.code}</code>
      </th>
      <td>{sku.variant}</td>
      <td>{sku.packing}</td>
      <td>
        <span className="product-detail__unit">{sku.unit}</span>
        <span className="product-detail__note-small">{sku.moqNote}</span>
      </td>
      <td className="product-detail__sku-action">
        <div className="sku-qty-group">
          <div className="sku-stepper" role="group" aria-label={`Quantity for ${sku.code}`}>
            <button
              type="button"
              className="sku-stepper__btn"
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              disabled={qty <= 1}
              aria-label={`Decrease quantity for ${sku.code}`}
            >
              −
            </button>
            <output className="sku-stepper__val" aria-label={`Quantity for ${sku.code}`}>
              {qty}
            </output>
            <button
              type="button"
              className="sku-stepper__btn"
              onClick={() => setQty((prev) => Math.min(9999, prev + 1))}
              aria-label={`Increase quantity for ${sku.code}`}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="add-quote-btn"
            onClick={() => onAdd(product, sku, qty)}
            aria-label={`Add ${qty} × ${product.name}, SKU ${sku.code}, to quote list`}
          >
            <PlusIcon />
            Add
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useQuote();
  const product = PRODUCT_BY_SLUG.get(slug);

  if (!product) {
    return <NotFound />;
  }

  const specs = getTechnicalSpecs(product.slug);
  const primarySku = product.skus[0];
  const enquiryMailto = `mailto:${CONTACT.emails.work}?subject=${encodeURIComponent(
    `Enquiry — ${product.name}`,
  )}&body=${encodeURIComponent(
    `Hello Rohit Enterprises,\n\nI would like specifications, sample availability, and a quotation for ${product.name}.\n\nSize / ply / packing:\nQuantity:\nDestination port:\n`,
  )}`;

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category),
    )
    .slice(0, 3);

  return (
    <>
      <section className="product-detail-hero" aria-labelledby="product-detail-title">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className="product-detail__grid">
            <div className="product-detail__media">
              <ProductImageSlot
                image={product.image}
                slug={product.slug}
                alt={`${product.name} — medical textile product`}
              />
            </div>

            <div className="product-detail__intro">
              <p className="eyebrow">{product.categoryLabel}</p>
              <h1 id="product-detail-title">{product.name}</h1>
              <p className="product-detail__desc">{product.description}</p>

              <ul className="product-detail__highlights">
                {product.highlights.map((item) => (
                  <li key={item}>
                    <span className="product-detail__arrow" aria-hidden="true">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="product-detail__actions">
                <button
                  type="button"
                  className="add-quote-btn product-detail__add-main"
                  onClick={() => addItem(product, primarySku)}
                >
                  <PlusIcon />
                  Add Reference SKU to Quote
                </button>
                <ActionPill variant="inverted" href={enquiryMailto}>
                  Email Enquiry
                </ActionPill>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--grey product-detail-specs"
        aria-labelledby="specs-table-title"
      >
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="eyebrow">Technical specification</p>
              <h2 id="specs-table-title">Specification details</h2>
              <p>
                Values marked for confirmation are finalized in writing against your
                target specification and sample approval prior to production.
              </p>
            </div>
          </div>

          <div
            className="table-scroll"
            role="region"
            aria-label={`${product.name} technical specification table`}
            tabIndex={0}
          >
            <table className="spec-table detail-spec-table">
              <caption className="sr-only">
                Detailed technical specification parameters for {product.name}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Parameter</th>
                  <th scope="col">Details / Status</th>
                </tr>
              </thead>
              <tbody>
                {TECHNICAL_SPEC_FIELDS.map((field) => (
                  <tr key={field.key}>
                    <th scope="row">{field.label}</th>
                    <td>{specs[field.key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {product.verificationNote ? (
            <p className="product-detail__verification">
              <strong>Confirmation note:</strong> {product.verificationNote}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section product-detail-skus" aria-labelledby="skus-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="eyebrow">Variants &amp; SKUs</p>
              <h2 id="skus-title">Reference sizes and packing formats</h2>
              <p>
                Select quantities and add individual SKUs to your quote list. Packing
                counts shown are indicative reference formats and confirmed per order.
              </p>
            </div>
          </div>

          <div
            className="table-scroll"
            role="region"
            aria-label={`${product.name} SKU table`}
            tabIndex={0}
          >
            <table className="spec-table detail-sku-table">
              <caption className="sr-only">
                Available reference SKUs for {product.name} with quantity controls
              </caption>
              <thead>
                <tr>
                  <th scope="col">SKU</th>
                  <th scope="col">Variant / Size</th>
                  <th scope="col">Packing (indicative)</th>
                  <th scope="col">Unit &amp; note</th>
                  <th scope="col">Quote list</th>
                </tr>
              </thead>
              <tbody>
                {product.skus.map((sku) => (
                  <SkuRow
                    key={sku.code}
                    product={product}
                    sku={sku}
                    onAdd={addItem}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        className="section section--grey product-detail-related"
        aria-labelledby="related-title"
      >
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="eyebrow">Other products</p>
              <h2 id="related-title">Continue browsing the range</h2>
            </div>
            <Link to="/products" className="text-link">
              All products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="related-grid">
            {relatedProducts.map((related) => (
              <article className="related-card" key={related.slug}>
                <Link
                  to={`/products/${related.slug}`}
                  className="related-card__media"
                  aria-label={`View ${related.name} specifications`}
                >
                  <ProductImageSlot
                    image={related.image}
                    slug={related.slug}
                    alt={`${related.name} — medical textile product`}
                  />
                </Link>
                <div className="related-card__body">
                  <p className="related-card__category">{related.categoryLabel}</p>
                  <h3>
                    <Link to={`/products/${related.slug}`}>{related.name}</Link>
                  </h3>
                  <Link
                    to={`/products/${related.slug}`}
                    className="related-card__link"
                  >
                    View specifications <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
