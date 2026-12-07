import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const SWIPE_THRESHOLD = 50;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Endless "one card at a time" slider with autoplay, swipe, dots and pause on hover / focus.
 * Used by the Home One and Home Three "Powerful Better Together" sliders.
 *
 * How the endless loop works: the items are rendered several times in a row and the current
 * index is kept inside the middle copy. After sliding into a neighbouring copy, the index
 * silently jumps back to the same card in the middle copy (no animation).
 *
 * The track element should get `style={{ '--index': index }}` and the `is-instant` class while
 * `instant` is true; its CSS transition must last `transitionMs`.
 */
export function useLoopSlider(items, { autoplayMs, transitionMs = 600 }) {
  const total = items.length;
  const copies = Math.max(3, Math.ceil(9 / total));
  const middle = Math.floor(copies / 2);
  const base = total * middle;

  const wrap = useCallback((i) => base + ((((i - base) % total) + total) % total), [base, total]);

  const [index, setIndex] = useState(base);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const locked = useRef(false);
  const touchStartX = useRef(null);

  // position (0 … total-1) of the card at the start of the view
  const active = wrap(index) - base;

  // every rendered card: `real` = the middle copy (the others are aria-hidden duplicates)
  const slides = useMemo(
    () =>
      Array.from({ length: copies }, (_, copy) =>
        items.map((item, pos) => ({ item, pos, key: `${copy}-${pos}`, real: copy === middle }))
      ).flat(),
    [items, copies, middle]
  );

  const goTo = useCallback(
    (target) => {
      if (locked.current) return; // one move at a time
      locked.current = true;
      setTimeout(() => {
        locked.current = false;
      }, transitionMs + 50);
      setInstant(false);
      setIndex(target);
    },
    [transitionMs]
  );

  const next = useCallback(() => goTo((i) => i + 1), [goTo]);
  const prev = useCallback(() => goTo((i) => i - 1), [goTo]);
  const show = useCallback((pos) => goTo(base + pos), [goTo, base]);

  // Seamless loop: once the slide animation ends outside the middle copy, jump back without animation
  useEffect(() => {
    if (index === wrap(index)) return undefined;
    const timer = setTimeout(() => {
      setInstant(true);
      setIndex(wrap);
    }, transitionMs);
    return () => clearTimeout(timer);
  }, [index, wrap, transitionMs]);

  // Autoplay one card at a time; pauses on hover / keyboard focus
  useEffect(() => {
    if (paused || total < 2 || prefersReducedMotion()) return undefined;
    const timer = setTimeout(next, autoplayMs);
    return () => clearTimeout(timer);
  }, [index, paused, next, total, autoplayMs]);

  // spread on the element that wraps the slider + dots
  const carouselProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
    },
  };

  // spread on the viewport (the element that clips the track): swipe left / right
  const viewportProps = {
    onTouchStart: (e) => {
      touchStartX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      if (touchStartX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > SWIPE_THRESHOLD) (dx < 0 ? next : prev)();
      touchStartX.current = null;
    },
  };

  return { slides, index, instant, active, total, next, prev, show, carouselProps, viewportProps };
}
