import { useEffect } from 'react';

// Inertial page scrolling with Lenis: the mouse wheel sets a target and the
// page eases towards it, instead of jumping in steps. The page still scrolls
// natively (sticky header, scroll-reveal and the progress bar keep working).
//
// Loaded only for mouse/trackpad visitors who have not asked for reduced
// motion. Phones and tablets keep their own touch momentum, and nothing is
// loaded at build time (pre-rendering) or without JavaScript.
let lenis = null;

export const hasSmoothScroll = () => lenis !== null;

// Scroll the page to a position (number) or an element. Falls back to the
// browser when Lenis is not running.
export function scrollPage(target, { immediate = false } = {}) {
  if (lenis) { lenis.scrollTo(target, { immediate, force: true }); return; }
  if (typeof target === 'number') window.scrollTo(0, target);
  else target.scrollIntoView();
}

export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let cancelled = false;
    let instance = null;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      instance = new Lenis({
        autoRaf: true,
        lerp: 0.11, // lower = longer glide
        anchors: true, // in-page #links glide to their target
        allowNestedScroll: true, // menus and wide tables scroll on their own
        stopInertiaOnNavigate: true,
        // While the mobile menu is open the page behind it must not move.
        virtualScroll: () => document.body.style.overflow !== 'hidden',
      });
      lenis = instance;
    });
    return () => {
      cancelled = true;
      if (instance) { instance.destroy(); if (lenis === instance) lenis = null; }
    };
  }, []);
}
