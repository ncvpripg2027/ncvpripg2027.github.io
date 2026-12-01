import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { nav, groupFor, partners, site } from '../site';
import { LogoStrip } from './ui';
import { asset } from '../lib/base';
import useReveal from '../lib/useReveal';
import { routeFor, notFound } from '../routes';
import { headFor, applyHead } from '../seo';

const Chevron = () => (
  <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);
const PinIcon = () => (
  <svg className="nav-featured__icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="currentColor" />
    <circle cx="12" cy="10" r="2.6" fill="#fff" />
  </svg>
);

function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const activeGroup = groupFor(pathname)?.label;

  // Close everything on route change.
  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Click outside / Escape closes dropdowns.
  useEffect(() => {
    const onDown = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null); };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (openMenu) {
          document.getElementById(`nav-trigger-${openMenu}`)?.focus();
          setOpenMenu(null);
        } else setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [openMenu]);

  useEffect(() => { document.body.style.overflow = mobileOpen ? 'hidden' : ''; }, [mobileOpen]);

  const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="brand" aria-label={`${site.short} ${site.year} home`}>
          <img src={asset('/assets/img/logo.png')} alt="" width="52" height="52" />
          <span className="brand__text">
            <span className="brand__name">{site.short} {site.year}</span>
            <span className="brand__meta">{site.hostShort}</span>
          </span>
        </Link>
        <a className="host-logo" href={site.hostUrl} target="_blank" rel="noopener noreferrer" aria-label={`${site.host} (opens in new tab)`}>
          <img src={site.hostLogo} alt="IISER Bhopal logo" width="52" height="52" />
        </a>

        <nav ref={navRef} id="primary-nav" className={`primary-nav${mobileOpen ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            {nav.map((g) => {
              const key = g.label.toLowerCase();
              const open = openMenu === key;
              return (
                <li
                  key={key}
                  className="nav-item"
                  onMouseEnter={() => isDesktop() && setOpenMenu(key)}
                  onMouseLeave={() => isDesktop() && setOpenMenu(null)}
                >
                  <button
                    id={`nav-trigger-${key}`}
                    type="button"
                    className={`nav-trigger${activeGroup === g.label ? ' is-active' : ''}`}
                    aria-expanded={open}
                    aria-controls={`nav-menu-${key}`}
                    onClick={() => setOpenMenu(open ? null : key)}
                  >
                    {g.label}<Chevron />
                  </button>
                  <ul id={`nav-menu-${key}`} className={`nav-menu${open ? ' is-open' : ''}`}>
                    {g.items.map((i) => (
                      <li key={i.to || i.href}>
                        {i.href ? (
                          <a href={i.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{i.label}</a>
                        ) : (
                          <NavLink to={i.to} end tabIndex={open ? 0 : -1} className={i.featured ? 'nav-featured' : undefined}>
                            {i.featured && <PinIcon />}
                            <span className="nav-featured__label">{i.label}</span>
                            {i.tag && <span className="nav-tag">{i.tag}</span>}
                          </NavLink>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li className="nav-item"><NavLink className="nav-link" to="/registration">Registration</NavLink></li>
          </ul>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="primary-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <div>
            <p><strong>{site.short} {site.year}</strong>, {site.host}</p>
            <p>In association with {site.association}</p>
            <p>
              Contact: <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <LogoStrip logos={partners} />
        </div>
        <p className="footer-copy">© {site.year} {site.short}. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Reading-progress bar and back-to-top button. Updates a CSS variable once per
// animation frame while scrolling (no re-renders, no layout work).
function ScrollChrome() {
  const bar = useRef(null);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.current?.style.setProperty('--progress', p.toFixed(4));
      setShowTop(window.scrollY > 600);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return (
    <>
      <div ref={bar} className="scroll-progress" aria-hidden="true" />
      <button
        type="button"
        className={`to-top${showTop ? ' is-visible' : ''}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useReveal('main', pathname);
  // Keep <title>, description, canonical and social tags in sync with the route.
  useEffect(() => {
    const route = routeFor(pathname);
    applyHead(headFor(route || notFound, { isNotFound: !route }));
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollChrome />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
