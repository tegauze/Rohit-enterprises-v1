import ActionPill from '../components/ActionPill';
import { TOTAL_SKUS } from '../data/siteConfig';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container">
        <div className="not-found__top">
          <p className="eyebrow">Error 404 · Route not found</p>
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
        </div>

        <div className="not-found__divider" aria-hidden="true" />

        <div className="not-found__body">
          <div className="not-found__copy">
            <h1 id="not-found-title">
              This specification or page could not be found.
            </h1>
            <p>
              The address may be mistyped, outdated, or moved. Return home, browse the
              full catalog, or send our team the SKU or document you were looking for.
            </p>
          </div>

          <nav className="not-found__actions" aria-label="Recovery actions">
            <ActionPill variant="primary" to="/">
              Back to Home
            </ActionPill>
            <ActionPill variant="inverted" to="/products">
              Browse {TOTAL_SKUS} SKUs
            </ActionPill>
            <ActionPill variant="inverted" to="/contact">
              Contact / Enquiry
            </ActionPill>
          </nav>
        </div>

        <dl className="not-found__meta" aria-label="Site quick reference">
          <div>
            <dt>HSN</dt>
            <dd>3005</dd>
          </div>
          <div>
            <dt>Standards</dt>
            <dd>IS / BP / EN 14079 (on enquiry)</dd>
          </div>
          <div>
            <dt>Dispatch</dt>
            <dd>EXW Rajapalayam · FOB Tuticorin &amp; Chennai</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
