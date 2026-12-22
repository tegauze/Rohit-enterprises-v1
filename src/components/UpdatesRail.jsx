import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { UPDATES } from '../data/updates';
import './UpdatesRail.css';

function UpdateMedia({ update, index }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasImage = Boolean(update.image) && failedSrc !== update.image;

  return (
    <div className="update-card__media">
      {hasImage ? (
        <img
          src={update.image}
          alt=""
          width="800"
          height="450"
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(update.image)}
        />
      ) : (
        <div className="update-card__fallback" aria-hidden="true">
          <span className="update-card__fallback-index">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="update-card__fallback-tag">{update.category}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Horizontal editorial updates rail shared by Home and Resources.
 * Uses circular ← / → controls and native scroll-snap for the card row.
 */
export default function UpdatesRail({ id, className = '' }) {
  const headingId = useId();
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    function syncControls() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setCanPrev(track.scrollLeft > 4);
      setCanNext(track.scrollLeft < maxScroll - 4);
    }

    syncControls();
    track.addEventListener('scroll', syncControls, { passive: true });
    window.addEventListener('resize', syncControls);
    return () => {
      track.removeEventListener('scroll', syncControls);
      window.removeEventListener('resize', syncControls);
    };
  }, []);

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.update-card');
    const gap = 24;
    const step = (card?.getBoundingClientRect().width || 380) + gap;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * step, behavior: reduce ? 'auto' : 'smooth' });
  }

  return (
    <section
      id={id}
      className={`section updates ${className}`.trim()}
      aria-labelledby={headingId}
    >
      <div className="container">
        <div className="section-head updates__head" data-reveal>
          <div className="section-head__copy">
            <p className="eyebrow">Updates &amp; resources</p>
            <h2 id={headingId}>Practical notes from the converting floor.</h2>
            <p>
              Standards reminders, export documentation cues, and private-label
              checklists for medical textile buyers.
            </p>
          </div>
          <div className="updates__controls" role="group" aria-label="Scroll updates">
            <button
              type="button"
              className="updates__nav"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous update"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="updates__nav"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next update"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul className="updates__track" ref={trackRef} aria-label="Latest updates">
          {UPDATES.map((update, index) => (
            <li className="update-card" key={update.id} data-reveal>
              <UpdateMedia update={update} index={index} />
              <div className="update-card__body">
                <p className="update-card__meta">
                  <time dateTime={update.date}>{update.dateLabel}</time>
                  <span className="update-card__sep" aria-hidden="true">
                    /
                  </span>
                  <span>{update.category}</span>
                </p>
                <h3 className="update-card__title">
                  <Link to={update.to} className="update-card__link">
                    {update.title}
                  </Link>
                </h3>
                <p className="update-card__summary">{update.summary}</p>
                <span className="update-card__more" aria-hidden="true">
                  Read note <span className="update-card__more-arrow">→</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
