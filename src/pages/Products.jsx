import { useMemo, useState } from 'react';
import ActionPill from '../components/ActionPill';
import ProductImageSlot from '../components/ProductImageSlot';
import { useQuote } from '../context/QuoteContext';
import useScrollReveal from '../hooks/useScrollReveal';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/siteConfig';
import { TECHNICAL_SPEC_FIELDS, getTechnicalSpecs } from '../data/products';
import './Products.css';

const TOTAL_SKUS = PRODUCTS.reduce((sum, product) => sum + product.skus.length, 0);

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
  const [activeCategory, setActiveCategory] = useState('all');
  const [view, setView] = useState('grid');
  const { addItem } = useQuote();
  useScrollReveal([view, activeCategory]);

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
            <p className="eyebrow">Product catalog</p>
            <h1>Medical textiles, specified SKU by SKU.</h1>
            <p>
              Filter by product family, compare composition, mesh, sterilization,
              and packing in a card grid or spec table, then add any SKU to your
              quote list for a bulk enquiry.
            </p>
          </div>
          <div className="catalog-hero__counts" aria-label="Catalog summary">
            <div>
              <strong>{PRODUCTS.length}</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>{TOTAL_SKUS}</strong>
              <span>Primary SKUs</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section catalog" aria-labelledby="catalog-title">
        <div className="container">
          <h2 id="catalog-title" className="sr-only">
            Medical textile product catalog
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
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                    <span className="filter-pill__count" aria-hidden="true">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="view-toggle" role="group" aria-label="Catalog view">
              <button
                type="button"
                className={`view-toggle__btn${view === 'grid' ? ' view-toggle__btn--active' : ''}`}
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <GridIcon />
                Card grid
              </button>
              <button
                type="button"
                className={`view-toggle__btn${view === 'table' ? ' view-toggle__btn--active' : ''}`}
                aria-pressed={view === 'table'}
                onClick={() => setView('table')}
              >
                <TableIcon />
                Spec table
              </button>
            </div>
          </div>

          <p className="catalog__meta" role="status" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'category' : 'categories'} ·{' '}
            {visibleSkuCount} {visibleSkuCount === 1 ? 'SKU' : 'SKUs'} · 7 technical
            fields per product
          </p>

          {view === 'grid' ? (
            <div className="catalog-grid" data-reveal>
              {filteredProducts.map((product) => {
                const specs = getTechnicalSpecs(product.slug);
                return (
                  <article className="catalog-card" key={product.slug}>
                    <ProductImageSlot
                      slug={product.slug}
                      alt={`${product.name} — medical textile product`}
                      className="catalog-card__media"
                    />
                    <div className="catalog-card__body">
                      <p className="catalog-card__category">{product.categoryLabel}</p>
                      <h3>{product.name}</h3>
                      <p className="catalog-card__spec">{product.keySpec}</p>
                      <p className="catalog-card__summary">{product.summary}</p>

                      <dl
                        className="catalog-card__tech"
                        aria-label={`${product.name} technical specifications`}
                      >
                        {TECHNICAL_SPEC_FIELDS.map((field) => (
                          <div className="catalog-card__tech-row" key={field.key}>
                            <dt>{field.label}</dt>
                            <dd>{specs[field.key]}</dd>
                          </div>
                        ))}
                      </dl>

                      <ul
                        className="catalog-card__skus"
                        aria-label={`${product.name} SKUs`}
                      >
                        {product.skus.map((sku) => (
                          <li className="catalog-sku" key={sku.code}>
                            <div className="catalog-sku__info">
                              <span className="catalog-sku__code">{sku.code}</span>
                              <span className="catalog-sku__variant">{sku.variant}</span>
                              <span className="catalog-sku__packing">
                                {sku.packing} · {sku.unit}
                              </span>
                            </div>
                            <button
                              type="button"
                              className="add-quote-btn"
                              onClick={() => addItem(product, sku)}
                              aria-label={`Add ${product.name}, SKU ${sku.code}, to quote list`}
                            >
                              <PlusIcon />
                              Add to Quote
                            </button>
                          </li>
                        ))}
                      </ul>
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
              data-reveal
            >
              <table className="spec-table catalog-table">
                <caption className="sr-only">
                  Product SKUs with variants, technical specifications, packing, units,
                  and add to quote actions
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">SKU</th>
                    <th scope="col">Variant</th>
                    {TECHNICAL_SPEC_FIELDS.map((field) => (
                      <th scope="col" key={field.key}>
                        {field.label}
                      </th>
                    ))}
                    <th scope="col">Packing</th>
                    <th scope="col">Unit &amp; note</th>
                    <th scope="col">Quote</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.flatMap((product) => {
                    const specs = getTechnicalSpecs(product.slug);
                    return product.skus.map((sku) => (
                      <tr key={`${product.slug}:${sku.code}`}>
                        <th scope="row">
                          <span className="catalog-table__product">{product.name}</span>
                          <span className="catalog-table__category">
                            {product.categoryLabel}
                          </span>
                        </th>
                        <td>
                          <code className="catalog-table__code">{sku.code}</code>
                        </td>
                        <td>{sku.variant}</td>
                        {TECHNICAL_SPEC_FIELDS.map((field) => (
                          <td className="catalog-table__spec" key={field.key}>
                            {specs[field.key]}
                          </td>
                        ))}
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
                We confirm sampling, private-label artwork, and bulk production before
                quotation.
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
