import React, { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../site';

/* -------------------------------------------------------------------------
   usePageMeta — sets <title> and meta description per route.
   ------------------------------------------------------------------------- */
export function usePageMeta() {
  // Head tags are now managed centrally from routes.js (see Layout / seo.js).
}

/* -------------------------------------------------------------------------
   Page — standard page shell: header block (title, subtitle, lede, actions,
   sibling tabs) followed by the page body.
   ------------------------------------------------------------------------- */
export function Page({ title, eyebrow, lede, description, actions, children }) {
  usePageMeta(title, description || lede);
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1>{title}</h1>
          {eyebrow && <p className="page-header__sub">{eyebrow}</p>}
          {lede && <p className="page-header__lede">{lede}</p>}
          {actions && <div className="page-header__actions btn-row">{actions}</div>}
        </div>
      </header>
      {children}
    </>
  );
}

/* Section — vertical rhythm block. variant: 'surface' | 'tight' */
export function Section({ id, title, intro, variant, narrow, children }) {
  const cls = ['section', variant && `section--${variant}`].filter(Boolean).join(' ');
  return (
    <section id={id} className={cls} aria-labelledby={title && id ? `${id}-title` : undefined}>
      <div className={`container${narrow ? ' container--narrow' : ''}`}>
        {(title || intro) && (
          <div className="section-head">
            {title && <h2 id={id ? `${id}-title` : undefined}>{title}</h2>}
            {intro && <p>{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* WithToc — kept for compatibility; renders content only (no side index). */
export function WithToc({ children }) {
  return <>{children}</>;
}

/* Button — internal (to) or external (href) link styled as a button. */
export function Button({ to, href, variant = 'primary', size, children, ...rest }) {
  const cls = ['btn', `btn--${variant}`, size && `btn--${size}`].filter(Boolean).join(' ');
  if (to) return <Link className={cls} to={to} {...rest}>{children}</Link>;
  const ext = href && /^https?:|\.pdf$/i.test(href);
  return (
    <a className={cls} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}

/* ExtLink — external link that opens in a new tab safely. */
export function ExtLink({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

/* Callout — highlighted note. tone: 'info' | 'alert' */
export function Callout({ tone = 'info', title, children }) {
  return (
    <div className={`callout${tone === 'alert' ? ' callout--alert' : ''}`} role={tone === 'alert' ? 'note' : undefined}>
      {title && <strong>{title}</strong>}
      {children}
    </div>
  );
}

/* DataTable — columns: [{ key, label, className?, render?(row) }] */
export function DataTable({ columns, rows, caption }) {
  return (
    <div className="table-wrap">
      <table className="table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>{columns.map((c) => <th key={c.key} scope="col" className={c.className}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c.key} className={c.className}>{c.render ? c.render(r) : r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Person card with graceful fallback to initials if the photo is missing. */
export function Person({ name, affiliation, image, website, pending, children }) {
  const [broken, setBroken] = useState(!image);
  const initials = name.replace(/^(Prof|Dr|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('');
  return (
    <li className="person">
      {broken ? (
        <div className="person__initials" aria-hidden="true">{pending ? '—' : initials}</div>
      ) : (
        <img src={image} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} />
      )}
      <span className="person__name">
        {website ? (
          <a href={website} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        ) : (
          name
        )}
      </span>
      {affiliation && <span className="person__aff">{affiliation}</span>}
      {children}
    </li>
  );
}

export function PeopleGroup({ title, people, level = 2 }) {
  const H = `h${level}`;
  return (
    <div className="people-group">
      <H>{title}</H>
      <ul className="people">
        {people.map((p, i) => <Person key={p.name + i} {...p} />)}
      </ul>
    </div>
  );
}

/* Feature — photo + text row (speakers, tutorials, challenges). */
export function Feature({ image, imageAlt = '', title, meta, children }) {
  return (
    <article className="feature">
      {image ? (
        <div className="feature__media">
          <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        </div>
      ) : <div className="feature__media" aria-hidden="true" />}
      <div className="feature__body">
        <div>
          <h3>{title}</h3>
          {meta && <div className="card__meta">{meta}</div>}
        </div>
        {children}
      </div>
    </article>
  );
}

/* Tabs — accessible (roving focus with arrow keys). tabs: [{ id, label, sub?, content }] */
export function Tabs({ tabs, initial = 0, label }) {
  const uid = useId();
  const [active, setActive] = useState(initial);
  useEffect(() => setActive(initial), [initial]);
  const onKey = (e) => {
    const n = tabs.length;
    let next = null;
    if (e.key === 'ArrowRight') next = (active + 1) % n;
    if (e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      document.getElementById(`${uid}-tab-${next}`)?.focus();
    }
  };
  return (
    <div className="tabs">
      <div role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`${uid}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {t.label}
            {t.sub && <small>{t.sub}</small>}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          id={`${uid}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
        >
          {i === active && t.content}
        </div>
      ))}
    </div>
  );
}

export function LogoStrip({ logos }) {
  return (
    <div className="logo-strip">
      {logos.map((l) => <img key={l.src} src={l.src} alt={l.alt} loading="lazy" />)}
    </div>
  );
}

/* ToBeAnnounced — placeholder for sections whose 2027 details are not yet final. */
export function ToBeAnnounced({ children }) {
  return (
    <Callout title="To be announced">
      <p>{children}</p>
      <p>
        For queries, write to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Callout>
  );
}
