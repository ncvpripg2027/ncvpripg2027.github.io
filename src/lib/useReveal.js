import { useEffect } from 'react';

// Elements that fade/slide in as they scroll into view.
const SELECTOR = [
  '.home-main > section', '.sidebar > div', '.section-head', '.people-group', '.person', '.feature',
  '.card', '.dates', '.table-wrap', '.callout', '.prose > h2', '.slot', '.stat', '.news-list li',
  '.place', '.place-feature', '.highlight', '.gallery-strip img',
  // Running text on the call and information pages: paragraphs, lists, topic lists, button rows.
  '.section .prose > p', '.section .prose > ul:not(.topic-list)', '.section .prose > ol',
  '.topic-list li', '.container > .btn-row', '.prose > .btn-row',
  // Important Dates timeline: month labels and day rows.
  '.tl-month__label', '.tl-day',
].join(',');

// Scroll-reveal with IntersectionObserver. Only elements that start BELOW the
// fold are hidden (data-reveal="pending"), so nothing already on screen
// flickers, crawlers and no-JS visitors see everything, and layout never shifts
// (only opacity/transform change). Newly rendered pages are picked up via a
// MutationObserver. Does nothing if the user prefers reduced motion.
export default function useReveal(rootSelector = 'main', key) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const root = document.querySelector(rootSelector);
    if (!root) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-reveal', 'in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    const scan = () => {
      const vh = window.innerHeight;
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.hasAttribute('data-reveal')) return;
        if (el.getBoundingClientRect().top < vh) { el.setAttribute('data-reveal', 'skip'); return; }
        // Small stagger for siblings revealed together (e.g. a row of cards).
        const idx = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
        if (idx > 0) el.style.setProperty('--reveal-delay', `${Math.min(idx, 6) * 60}ms`);
        el.setAttribute('data-reveal', 'pending');
        io.observe(el);
      });
    };

    const raf = requestAnimationFrame(scan);
    const mo = new MutationObserver(() => requestAnimationFrame(scan));
    mo.observe(root, { childList: true, subtree: true });
    return () => { cancelAnimationFrame(raf); mo.disconnect(); io.disconnect(); };
  }, [rootSelector, key]);
}
