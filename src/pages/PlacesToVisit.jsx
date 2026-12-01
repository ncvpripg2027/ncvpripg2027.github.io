import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as placesData from '../data/places';
import { site } from '../site';

const { places, placeGroups } = placesData;
const heroImages = placesData.heroImages || [];
const highlights = placesData.bhopalHighlights || [];

// '/x/y.jpg' -> '/x/y-sm.jpg' (640 px thumbnail generated alongside each photo)
const small = (src) => src.replace(/\.jpg$/, '-sm.jpg');

function Credit({ photo }) {
  if (!photo) return null;
  return (
    <span className="place__credit">
      Photo:{' '}
      <a href={photo.file} target="_blank" rel="noopener noreferrer">{photo.author}</a>
      {photo.license && (
        <>
          ,{' '}
          {photo.licenseUrl ? (
            <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>
          ) : photo.license}
        </>
      )}
      , via Wikimedia Commons
    </span>
  );
}

/* Full-screen photo viewer using the native <dialog> element. */
function Lightbox({ items, index, onClose, onMove }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);
  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onMove]);
  const item = index !== null ? items[index] : null;
  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {item && (
        <figure key={item.src}>
          <img src={item.src} alt={item.alt} />
          <figcaption>
            <strong>{item.name}</strong> <Credit photo={item.photo} />
          </figcaption>
        </figure>
      )}
      <button type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Close">×</button>
      <button type="button" className="lightbox__btn lightbox__prev" onClick={() => onMove(-1)} aria-label="Previous photo">‹</button>
      <button type="button" className="lightbox__btn lightbox__next" onClick={() => onMove(1)} aria-label="Next photo">›</button>
    </dialog>
  );
}

function PlaceRow({ place, flip, onOpen }) {
  const photos = [
    { src: place.image, alt: place.imageAlt, photo: place.photo },
    ...(place.gallery || []),
  ];
  const [active, setActive] = useState(0);
  const current = photos[active];
  return (
    <article className={`place-feature${flip ? ' place-feature--flip' : ''}`} id={place.slug}>
      <div className="place-feature__media">
        <button type="button" className="place-feature__main" onClick={() => onOpen(place.slug, active)} aria-label={`Enlarge photo of ${place.name}`}>
          <img
            key={current.src}
            src={current.src}
            srcSet={`${small(current.src)} 640w, ${current.src} 1200w`}
            sizes="(max-width: 900px) 100vw, 560px"
            alt={current.alt}
            loading="lazy"
            decoding="async"
          />
          {place.badge && <span className="place-feature__badge">{place.badge}</span>}
        </button>
        {photos.length > 1 && (
          <div className="place-feature__thumbs" role="group" aria-label={`More photos of ${place.name}`}>
            {photos.map((ph, i) => (
              <button
                type="button"
                key={ph.src}
                className={i === active ? 'is-active' : undefined}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-pressed={i === active}
              >
                <img src={small(ph.src)} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
        <Credit photo={current.photo} />
      </div>

      <div className="place-feature__body">
        <p className="place-feature__loc">{place.location}</p>
        <h3>{place.name}</h3>
        {place.tagline && <p className="place-feature__tagline">{place.tagline}</p>}
        {place.blurb && <p className="place-feature__blurb">{place.blurb}</p>}
        <ul className="place-feature__chips" aria-label="Distance from IISER Bhopal">
          <li><span>Distance</span>{place.distance}</li>
          <li><span>By road</span>{place.time}</li>
        </ul>
        <div className="btn-row">
          <a className="btn btn--primary btn--sm" href={place.directions} target="_blank" rel="noopener noreferrer">
            Directions from IISER Bhopal
          </a>
          {place.info && (
            <a className="btn btn--secondary btn--sm" href={place.info} target="_blank" rel="noopener noreferrer">
              More information
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PlacesToVisit() {
  // Flat list of every photo, for the lightbox.
  const all = places.flatMap((p) =>
    [{ src: p.image, alt: p.imageAlt, photo: p.photo }, ...(p.gallery || [])].map((ph, i) => ({
      ...ph, name: p.name, slug: p.slug, i,
    })),
  );
  const [lightbox, setLightbox] = useState(null);
  const open = useCallback((slug, i) => setLightbox(all.findIndex((a) => a.slug === slug && a.i === i)), [all]);
  const move = useCallback((d) => setLightbox((x) => (x === null ? x : (x + d + all.length) % all.length)), [all.length]);
  let row = 0;

  return (
    <>
      {/* Hero mosaic */}
      <header className="places-hero">
        <div className="container">
          <div className={`places-hero__mosaic${heroImages.length ? '' : ' places-hero__mosaic--empty'}`}>
            {heroImages.map((h, i) => (
              <figure key={h.src} className={`places-hero__tile places-hero__tile--${i + 1}`}>
                <img src={h.src} alt={h.alt} fetchpriority={i === 0 ? 'high' : undefined} decoding="async" />
                {h.caption && <figcaption>{h.caption}</figcaption>}
              </figure>
            ))}
            <div className="places-hero__text">
              <p className="places-hero__kicker">Places to Visit</p>
              <h1>Come for the conference. Stay for Bhopal.</h1>
              <p>
                Lakes, ancient stupas, prehistoric rock art and great food are all within easy reach of IISER Bhopal.
                Plan a few extra days around {site.short} {site.year}.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Why visit */}
      {highlights.length > 0 && (
        <section className="section" aria-labelledby="why-title">
          <div className="container">
            <div className="section-head"><h2 id="why-title">Why stay a little longer</h2></div>
            <div className="highlights">
              {highlights.map((h, i) => (
                <div className="highlight" key={h.title}>
                  <span className="highlight__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                  {h.source && (
                    <a className="highlight__src" href={h.source} target="_blank" rel="noopener noreferrer">Source</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Jump links */}
      <nav className="container places-jump" aria-label="Places by distance">
        {placeGroups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
      </nav>

      {placeGroups.map((g) => (
        <section className="section" id={g.id} key={g.id} aria-labelledby={`${g.id}-title`}>
          <div className="container">
            <div className="section-head">
              <h2 id={`${g.id}-title`}>{g.title}</h2>
              {g.intro && <p>{g.intro}</p>}
            </div>
            {places.filter((p) => p.group === g.id).map((p) => (
              <PlaceRow key={p.slug} place={p} flip={row++ % 2 === 1} onOpen={open} />
            ))}
          </div>
        </section>
      ))}

      <section className="places-cta">
        <div className="container">
          <h2>See you in Bhopal</h2>
          <p>{site.short} {site.year} · {site.hostShort} · {site.dates}</p>
          <div className="btn-row">
            <Link className="btn btn--light" to="/registration">Registration</Link>
            <Link className="btn btn--outline-light" to="/travel-info">How to reach</Link>
            <Link className="btn btn--outline-light" to="/accommodation">Where to stay</Link>
          </div>
          <p className="places-cta__note">
            Distances and driving times are approximate, measured from IISER Bhopal. Photos via Wikimedia Commons;
            authors and licences are credited with each photo.
          </p>
        </div>
      </section>

      <Lightbox items={all} index={lightbox} onClose={() => setLightbox(null)} onMove={move} />
    </>
  );
}
