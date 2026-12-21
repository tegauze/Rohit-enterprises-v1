import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ActionPill from '../components/ActionPill';
import ProductImageSlot from '../components/ProductImageSlot';
import UpdatesRail from '../components/UpdatesRail';
import { useQuote } from '../context/QuoteContext';
import useScrollReveal from '../hooks/useScrollReveal';
import useTilt3D from '../hooks/useTilt3D';
import { AUDIENCE_TABS, HERO, PROCESS_STEPS, PRODUCTS } from '../data/siteConfig';
import './Home.css';

const HOME_STATS = [
  { value: '10+', label: 'Years' },
  { value: '8', label: 'Categories' },
  { value: '22', label: 'SKUs' },
  { value: '2', label: 'Export Ports' },
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Gauze converting',
    body: 'Cutting, folding, and pleating for pads and swabs from 5 × 5 cm to 10 × 10 cm, in 8, 12, and 16 ply constructions.',
    cta: 'View gauze range',
    to: '/products',
  },
  {
    number: '02',
    title: 'Absorbent cotton',
    body: 'Bleached, carded cotton wool and jumbo rolls packed from 50 g clinical rolls to 100–140 cm converter widths.',
    cta: 'View cotton range',
    to: '/products',
  },
  {
    number: '03',
    title: 'Bandages & ortho',
    body: 'Woven-edge roller bandages and soft cast padding rolls wound to consistent length, width, and tension.',
    cta: 'View bandage range',
    to: '/products',
  },
  {
    number: '04',
    title: 'Kits & private label',
    body: 'Custom dialysis kit assemblies, pouch artwork, labels, batch codes, and export cartons prepared under your brand.',
    cta: 'Discuss a kit brief',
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
  const [imageFailed, setImageFailed] = useState(false);
  const tiltRef = useTilt3D({ maxTilt: 3 });

  return (
    <div className="home-hero__visual">
      <div ref={tiltRef} className="home-hero__frame tilt-3d">
        {imageFailed ? (
          <div
            className="home-hero__fallback"
            role="img"
            aria-label="Macro frame for absorbent cotton gauze photography"
          >
            <div className="home-hero__fallback-top">
              <span>Fig. 01 / Macro frame</span>
              <span>4:3</span>
            </div>
            <p className="home-hero__fallback-mid">
              Absorbent gauze · 19 × 15 mesh
            </p>
            <code className="home-hero__fallback-path">
              /images/hero-gauze-macro.jpg
            </code>
          </div>
        ) : (
          <img
            className="home-hero__image"
            src="/images/hero-gauze-macro.jpg"
            alt="Macro view of folded absorbent cotton gauze"
            width="1200"
            height="900"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <dl className="home-hero__data-strip" aria-label="Export specification summary">
        <div>
          <dt>HSN</dt>
          <dd>3005</dd>
        </div>
        <div>
          <dt>Standards</dt>
          <dd>IS / BP / EN 14079</dd>
        </div>
        <div>
          <dt>Export</dt>
          <dd>FOB Tuticorin &amp; Chennai</dd>
        </div>
      </dl>
    </div>
  );
}

function FeaturedProductCard({ product, onAdd }) {
  const tiltRef = useTilt3D({ maxTilt: 3 });
  const primarySku = product.skus[0];

  return (
    <article className="featured-card" data-reveal>
      <div ref={tiltRef} className="featured-card__media tilt-3d">
        <ProductImageSlot
          slug={product.slug}
          alt={`${product.name} — medical textile product`}
        />
      </div>
      <div className="featured-card__body">
        <p className="featured-card__category">{product.categoryLabel}</p>
        <h3 className="featured-card__name">{product.name}</h3>
        <p className="featured-card__spec">{product.keySpec}</p>
        <button
          type="button"
          className="add-quote-btn"
          onClick={() => onAdd(product, primarySku)}
          aria-label={`Add ${product.name}, SKU ${primarySku.code}, to quote list`}
        >
          <PlusIcon />
          Add to Quote
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  const [activeTabId, setActiveTabId] = useState(AUDIENCE_TABS[0].id);
  const tabRefs = useRef([]);
  const { addItem } = useQuote();
  useScrollReveal();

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
      {/* Band 1 — Editorial split hero */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">{HERO.eyebrow}</p>
            <h1 id="home-hero-title" className="home-hero__title">
              Absorbent cotton &amp; medical textiles, converted to your
              specification.
            </h1>
            <p className="home-hero__lede">
              We cut, fold, roll, and pack bleached cotton and gauze in Rajapalayam
              for hospitals, distributors, and private-label programs. Every lot is
              made to the approved ply, count, and carton mark, then dispatched EXW
              or FOB from Tuticorin and Chennai.
            </p>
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

      {/* Band 2 — Flat consulting-style metric strip */}
      <section className="home-stats" aria-label="Manufacturing metrics at a glance">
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
              <p className="eyebrow">What we do</p>
              <h2 id="capabilities-title">
                Converting, finishing, and packing under one roof.
              </h2>
              <p>
                Four practical capabilities cover the order: from bleached cotton
                and gauze to sealed private-label cartons ready for port dispatch.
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
            <span
              className="capabilities__junction capabilities__junction--center"
              aria-hidden="true"
            />
            <span
              className="capabilities__junction capabilities__junction--top"
              aria-hidden="true"
            />
            <span
              className="capabilities__junction capabilities__junction--bottom"
              aria-hidden="true"
            />
            <span
              className="capabilities__junction capabilities__junction--left"
              aria-hidden="true"
            />
            <span
              className="capabilities__junction capabilities__junction--right"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Band 4 — Audience switcher */}
      <section className="section audience" aria-labelledby="audience-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">Built around your supply chain</p>
              <h2 id="audience-title">One manufacturing floor, three ways to work with us.</h2>
              <p>
                Choose your buying context to see the specifications, packing options,
                and next step that matter most to your team.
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
                    <p className="audience__specs-label">What we align for this group</p>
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

      {/* Band 5 — Featured products with subtle 3D frames */}
      <section className="section featured" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">Product range</p>
              <h2 id="featured-title">Medical textiles, specified for your line.</h2>
              <p>
                Explore eight manufacturing categories. Add a primary SKU to your quote
                list now, or open the catalog to compare every size, ply, packing,
                and technical specification.
              </p>
            </div>
            <Link to="/products" className="text-link featured__all-link">
              Compare all 22 SKUs <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="featured__grid">
            {PRODUCTS.map((product) => (
              <FeaturedProductCard
                key={product.slug}
                product={product}
                onAdd={addItem}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Band 6 — Updates & resources rail */}
      <UpdatesRail />

      {/* Band 7 — B2B process */}
      <section className="section process" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div className="section-head__copy">
              <p className="eyebrow">How orders move</p>
              <h2 id="process-title">From specification to port, without guesswork.</h2>
              <p>
                Every bulk program follows the same three checkpoints so your team knows
                what is confirmed, what is in production, and what is ready to ship.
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
