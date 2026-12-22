import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import ProductImageSlot from '../components/ProductImageSlot';
import { useQuote } from '../context/QuoteContext';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  TOTAL_CATEGORIES,
  TOTAL_SKUS,
} from '../data/siteConfig';
import { getTechnicalSpecs } from '../data/products';
import './Products.css';

const VALID_CATEGORY_IDS = new Set(PRODUCT_CATEGORIES.map((c) => c.id));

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

function GridIcon() {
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
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

function TableIcon() {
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
      <rect x="3" y="4" width="18" height="16" />
      <path d="M3 9h18" />
      <path d="M3 14.5h18" />
      <path d="M9 9v11" />
    </svg>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const activeCategory = VALID_CATEGORY_IDS.has(paramCategory)
    ? paramCategory
    : 'all';
  const [view, setView] = useState('grid');
  const { addItem } = useQuote();
  useScrollReveal([view, activeCategory]);

  function handleSelectCategory(categoryId) {
    if (categoryId === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: categoryId }, { replace: true });
    }
  }

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const visibleSkuCount = useMemo(
    () => filteredProducts.reduce((sum, product) => sum + product.skus.length, 0),
    [filteredProducts],
  );

  return (
    <>
      <section className="page-hero catalog-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <p className="eyebrow">Product catalogue</p>
            <h1>Medical textiles, organized for quick comparison.</h1>
            <p>
              Filter by category, scan key parameters, and open any product page for
              its full specification table and SKU options. Add SKUs directly to your
              quote list for email enquiry.
            </p>
          </div>
          <div className="catalog-hero__counts" aria-label="Catalogue summary">
            <div>
              <strong>{TOTAL_CATEGORIES}</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>{TOTAL_SKUS}</strong>
              <span>Reference SKUs</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section catalog" aria-labelledby="catalog-title">
        <div className="container">
          <h2 id="catalog-title" className="sr-only">
            Medical textile product catalogue
          </h2>

          <div className="catalog__toolbar">
            <div className="filter-pills" role="group" aria-label="Filter by product category">
              {PRODUCT_CATEGORIES.map((category) => {
                const count =
                  category.id === 'all'
                    ? PRODUCTS.length
                    : PRODUCTS.filter((product) => product.category === category.id).length;
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    className={`filter-pill${active ? ' filter-pill--active' : ''}`}
                    aria-pressed={active}
                    aria-label={`${category.label}, ${count} ${
                      count === 1 ? 'product' : 'products'
                    }`}
                    onClick={() => handleSelectCategory(category.id)}
                  >
                    {category.label}
                    <span className="filter-pill__count" aria-hidden="true">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="view-toggle" role="group" aria-label="Catalogue view">
              <button
                type="button"
                className={`view-toggle__btn${view === 'grid' ? ' view-toggle__btn--active' : ''}`}
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <GridIcon />
                Cards
              </button>
              <button
                type="button"
                className={`view-toggle__btn${view === 'table' ? ' view-toggle__btn--active' : ''}`}
                aria-pressed={view === 'table'}
                onClick={() => setView('table')}
              >
                <TableIcon />
                Table
              </button>
            </div>
          </div>

          <p className="catalog__meta" role="status" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'} ·{' '}
            {visibleSkuCount} reference {visibleSkuCount === 1 ? 'SKU' : 'SKUs'}
          </p>

          {view === 'grid' ? (
            <div className="catalog-grid">
              {filteredProducts.map((product) => {
                const primarySku = product.skus[0];
                const keySpecs = (product.cardSpecs || []).slice(0, 3);
                return (
                  <article className="catalog-card" key={product.slug}>
                    <Link
                      to={`/products/${product.slug}`}
                      className="catalog-card__media-link"
                      aria-label={`View full specifications for ${product.name}`}
                    >
                      <ProductImageSlot
                        image={product.image}
                        slug={product.slug}
                        alt={`${product.name} — medical textile product`}
                        className="catalog-card__media"
                      />
                    </Link>

                    <div className="catalog-card__body">
                      <p className="catalog-card__category">{product.categoryLabel}</p>
                      <h3>
                        <Link to={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <p className="catalog-card__summary">{product.summary}</p>

                      {keySpecs.length > 0 ? (
                        <dl
                          className="catalog-card__specs"
                          aria-label={`${product.name} key specifications`}
                        >
                          {keySpecs.map((item) => (
                            <div className="catalog-card__spec-row" key={item.label}>
                              <dt>{item.label}</dt>
                              <dd>{item.value}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      <div className="catalog-card__actions">
                        <Link
                          to={`/products/${product.slug}`}
                          className="catalog-card__detail-btn"
                        >
                          View Specifications <span aria-hidden="true">→</span>
                        </Link>
                        <button
                          type="button"
                          className="add-quote-btn"
                          onClick={() => addItem(product, primarySku)}
                          aria-label={`Add ${product.name}, SKU ${primarySku.code}, to quote list`}
                        >
                          <PlusIcon />
                          Add to Quote
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              className="table-scroll catalog-table-wrap"
              role="region"
              aria-label="Product SKU specification table"
              tabIndex={0}
            >
              <table className="spec-table catalog-table">
                <caption className="sr-only">
                  Reference product SKUs with variants, packing, units, and add to
                  quote actions
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">SKU</th>
                    <th scope="col">Variant</th>
                    <th scope="col">Referenced standard</th>
                    <th scope="col">Packing (indicative)</th>
                    <th scope="col">Unit</th>
                    <th scope="col">Quote</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.flatMap((product) => {
                    const specs = getTechnicalSpecs(product.slug);
                    return product.skus.map((sku) => (
                      <tr key={`${product.slug}:${sku.code}`}>
                        <th scope="row">
                          <Link
                            to={`/products/${product.slug}`}
                            className="catalog-table__product"
                          >
                            {product.name}
                          </Link>
                          <span className="catalog-table__category">
                            {product.categoryLabel}
                          </span>
                        </th>
                        <td>
                          <code className="catalog-table__code">{sku.code}</code>
                        </td>
                        <td>{sku.variant}</td>
                        <td className="catalog-table__standard">{specs.standards}</td>
                        <td>{sku.packing}</td>
                        <td>
                          <span className="catalog-table__unit">{sku.unit}</span>
                          <span className="catalog-table__note">{sku.moqNote}</span>
                        </td>
                        <td className="catalog-table__action">
                          <button
                            type="button"
                            className="add-quote-btn"
                            onClick={() => addItem(product, sku)}
                            aria-label={`Add ${product.name}, SKU ${sku.code}, to quote list`}
                          >
                            <PlusIcon />
                            Add to Quote
                          </button>
                        </td>
                      </tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>
          )}

          <p className="catalog__footnote">
            *Standards alignment, exact sizes, ply/mesh/GSM, sterilization options,
            packing counts, MOQ, and lead times are confirmed against buyer
            specification during enquiry and sampling.
          </p>
        </div>
      </section>

      <section className="section catalog-help" aria-labelledby="catalog-help-title">
        <div className="container">
          <div className="catalog-help__panel" data-reveal>
            <div>
              <p className="eyebrow">Custom specifications</p>
              <h2 id="catalog-help-title">
                Need a size, ply, or kit configuration not listed?
              </h2>
              <p>
                Share your target specification, packing format, and destination port.
                We confirm feasibility, sampling, and pricing before production.
              </p>
            </div>
            <ActionPill variant="primary" to="/contact">
              Discuss a Custom SKU
            </ActionPill>
          </div>
        </div>
      </section>
    </>
  );
}
