import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import ProductImageSlot from '../components/ProductImageSlot';
import UpdatesRail from '../components/UpdatesRail';
import { useQuote } from '../context/QuoteContext';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  AUDIENCE_TABS,
  HERO,
  PROCESS_STEPS,
  PRODUCT_BY_SLUG,
  TOTAL_CATEGORIES,
  TOTAL_SKUS,
} from '../data/siteConfig';
import './Home.css';

const HOME_STATS = [
  { value: '2014', label: 'Established' },
  { value: String(TOTAL_CATEGORIES), label: 'Categories' },
  { value: String(TOTAL_SKUS), label: 'Reference SKUs' },
  { value: '2', label: 'Export Ports' },
];

const HERO_SHOWCASE_SLUGS = ['gauze-pads', 'gauze-swabs', 'roller-bandages'];

const FEATURED_SLUGS = [
  'gauze-pads',
  'gauze-swabs',
  'roller-bandages',
  'gamjee-pads',
  'cotton-balls',
  'cotton-wool',
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Gauze dressings',
    body: 'Folded gauze pads, swabs, and gamjee pad enquiries configured by size, ply, finish, and packing requirement.',
    cta: 'View gauze range',
    to: '/products?category=gauze-dressings',
  },
  {
    number: '02',
    title: 'Absorbent cotton',
    body: 'Cotton wool rolls, cotton balls, and wide-format jumbo roll supply discussed against buyer specifications.',
    cta: 'View cotton range',
    to: '/products?category=cotton-bulk',
  },
  {
    number: '03',
    title: 'Bandages & ortho',
    body: 'Cotton roller bandages and orthopaedic cast padding rolls in standard widths for clinical and distributor lines.',
    cta: 'View bandage range',
    to: '/products?category=bandages-ortho',
  },
  {
    number: '04',
    title: 'Kits & private label',
    body: 'Custom dialysis kit assemblies, label proofs, batch coding, and carton marks reviewed during sampling.',
    cta: 'Discuss a brief',
    to: '/contact',
  },
];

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

function HeroVisual() {
  const showcaseProducts = HERO_SHOWCASE_SLUGS.map((slug) =>
    PRODUCT_BY_SLUG.get(slug),
  ).filter(Boolean);
  const [primaryProduct, ...secondaryProducts] = showcaseProducts;

  return (
    <div className="home-hero__visual">
      <div className="home-hero__mosaic" aria-label="Featured verified product photos">
        {primaryProduct ? (
          <Link
            to={`/products/${primaryProduct.slug}`}
            className="hero-tile hero-tile--primary"
          >
            <div className="hero-tile__media">
              <img
                src={primaryProduct.image}
                alt={`${primaryProduct.name} — product photograph`}
                width="250"
                height="332"
                decoding="async"
              />
            </div>
            <div className="hero-tile__meta">
              <span className="hero-tile__label">{primaryProduct.name}</span>
              <span className="hero-tile__action" aria-hidden="true">
                Specs →
              </span>
            </div>
          </Link>
        ) : null}

        <div className="hero-tile-stack">
          {secondaryProducts.map((product) => (
            <Link
              key={product.slug}
              to={`/products/${product.slug}`}
              className="hero-tile hero-tile--secondary"
            >
              <div className="hero-tile__media">
                <img
                  src={product.image}
                  alt={`${product.name} — product photograph`}
                  width="250"
                  height="332"
                  decoding="async"
                />
              </div>
              <div className="hero-tile__meta">
                <span className="hero-tile__label">{product.name}</span>
                <span className="hero-tile__action" aria-hidden="true">
                  Specs →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <dl className="home-hero__data-strip" aria-label="Export and specification summary">
        <div>
          <dt>HSN</dt>
          <dd>3005</dd>
        </div>
        <div>
          <dt>Standards</dt>
          <dd>IS / BP / EN 14079*</dd>
        </div>
        <div>
          <dt>Dispatch</dt>
          <dd>EXW · FOB Tuticorin &amp; Chennai</dd>
        </div>
      </dl>
      <p className="home-hero__note">
        *Standards alignment, packing counts, and lead times are confirmed per order.
      </p>
    </div>
  );
}

function FeaturedProductCard({ product, onAdd }) {
  const primarySku = product.skus[0];

  return (
    <article className="featured-card" data-reveal>
      <Link
        to={`/products/${product.slug}`}
        className="featured-card__media"
        aria-label={`View ${product.name} specifications`}
      >
        <ProductImageSlot
          image={product.image}
          slug={product.slug}
          alt={`${product.name} — medical textile product`}
        />
      </Link>
      <div className="featured-card__body">
        <p className="featured-card__category">{product.categoryLabel}</p>
        <h3 className="featured-card__name">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="featured-card__spec">{product.keySpec}</p>
        <div className="featured-card__actions">
          <button
            type="button"
            className="add-quote-btn"
            onClick={() => onAdd(product, primarySku)}
            aria-label={`Add ${product.name}, SKU ${primarySku.code}, to quote list`}
          >
            <PlusIcon />
            Add to Quote
          </button>
          <Link to={`/products/${product.slug}`} className="featured-card__detail-link">
            Specifications <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [activeTabId, setActiveTabId] = useState(AUDIENCE_TABS[0].id);
  const tabRefs = useRef([]);
  const { addItem } = useQuote();
  useScrollReveal();

  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    PRODUCT_BY_SLUG.get(slug),
  ).filter(Boolean);

  function handleTabKeyDown(event, index) {
    const lastIndex = AUDIENCE_TABS.length - 1;
    let nextIndex = index;

    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;
    else return;

    event.preventDefault();
    const nextTab = AUDIENCE_TABS[nextIndex];
    setActiveTabId(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      {/* Band 1 — Editorial split hero with verified product showcase */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">{HERO.eyebrow}</p>
            <h1 id="home-hero-title" className="home-hero__title">
              {HERO.title}
            </h1>
            <p className="home-hero__lede">{HERO.subtitle}</p>
            <div className="home-hero__actions">
              <ActionPill variant="primary" to={HERO.primaryCta.to}>
                {HERO.primaryCta.label}
              </ActionPill>
              <ActionPill variant="inverted" to={HERO.secondaryCta.to}>
                {HERO.secondaryCta.label}
              </ActionPill>
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* Band 2 — Flat metric strip */}
      <section className="home-stats" aria-label="Company overview metrics">
        <div className="container">
          <div className="home-stats__grid">
            {HOME_STATS.map((stat) => (
              <div className="home-stat" key={stat.label}>
                <span className="home-stat__value">{stat.value}</span>
                <span className="home-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3 — Architectural 2×2 capabilities grid */}
      <section className="section capabilities" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">What we supply</p>
              <h2 id="capabilities-title">
                Practical medical textiles across four product groups.
              </h2>
              <p>
                Review the core range below or open the catalogue to filter by
                category, inspect specifications, and build a quote list.
              </p>
            </div>
          </div>

          <div className="capabilities__frame">
            <div className="capabilities__grid">
              {CAPABILITIES.map((item, index) => (
                <article
                  className={`capability${index === 0 ? ' capability--feature' : ''}`}
                  key={item.number}
                  data-reveal
                >
                  <span className="capability__number" aria-hidden="true">
                    {item.number}
                  </span>
                  <div className="capability__body">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                  <Link to={item.to} className="capability__link">
                    {item.cta} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 4 — Audience switcher */}
      <section className="section audience" aria-labelledby="audience-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">How buyers work with us</p>
              <h2 id="audience-title">
                Three procurement paths, one enquiry workflow.
              </h2>
              <p>
                Select your buying context to see what details help us confirm
                availability, sampling, and pricing quickly.
              </p>
            </div>
          </div>

          <div className="audience__switcher">
            <div className="audience__tabs" role="tablist" aria-label="Audience">
              {AUDIENCE_TABS.map((tab, index) => {
                const selected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`audience-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`audience-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={`audience__tab${selected ? ' audience__tab--active' : ''}`}
                    onClick={() => setActiveTabId(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {AUDIENCE_TABS.map((tab) => {
              const selected = tab.id === activeTabId;
              return (
                <div
                  key={tab.id}
                  id={`audience-panel-${tab.id}`}
                  role="tabpanel"
                  aria-labelledby={`audience-tab-${tab.id}`}
                  className="audience__panel"
                  tabIndex={0}
                  hidden={!selected}
                >
                  <div className="audience__panel-main">
                    <h3>{tab.title}</h3>
                    <p>{tab.body}</p>
                    <ActionPill variant="primary" to={tab.cta.to}>
                      {tab.cta.label}
                    </ActionPill>
                  </div>
                  <div className="audience__panel-specs">
                    <p className="audience__specs-label">Typical alignment points</p>
                    <ul>
                      {tab.specs.map((spec) => (
                        <li key={spec}>
                          <span className="audience__arrow" aria-hidden="true">
                            →
                          </span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 5 — Featured core products (balanced 3×2 grid) */}
      <section className="section featured" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">Core product range</p>
              <h2 id="featured-title">Selected products from our catalogue.</h2>
              <p>
                Open any product for its full specification table and SKU list, or
                add a reference SKU straight to your quote drawer.
              </p>
            </div>
            <Link to="/products" className="text-link featured__all-link">
              View all {TOTAL_CATEGORIES} categories ({TOTAL_SKUS} SKUs){' '}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="featured__grid">
            {featuredProducts.map((product) => (
              <FeaturedProductCard
                key={product.slug}
                product={product}
                onAdd={addItem}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Band 6 — Buyer notes rail */}
      <UpdatesRail />

      {/* Band 7 — B2B process */}
      <section className="section process" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">How orders move</p>
              <h2 id="process-title">From specification to dispatch, in three steps.</h2>
              <p>
                Every enquiry follows the same confirmation steps so specifications,
                packing, and shipping terms are agreed before production.
              </p>
            </div>
            <ActionPill variant="primary" to="/contact">
              Start Your Enquiry
            </ActionPill>
          </div>

          <ol className="process__grid">
            {PROCESS_STEPS.map((step) => (
              <li className="process__step" key={step.number} data-reveal>
                <span className="process__number" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
