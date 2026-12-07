import { useRef, useState } from 'react';

// Shared state + keyboard handling for a tablist (WAI-ARIA tabs pattern):
// Arrow keys move to the previous / next tab (wrapping at the ends), Home / End jump to the first / last.
//   const { active, setActive, onKeyDown, tabRef } = useTabs(tabs.length);
//   <div role="tablist" onKeyDown={onKeyDown}> … <button ref={tabRef(i)} tabIndex={i === active ? 0 : -1} …>
export function useTabs(count) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  const onKeyDown = (e) => {
    const targets = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in targets)) return;
    e.preventDefault();
    const next = (targets[e.key] + count) % count;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const tabRef = (i) => (el) => {
    tabRefs.current[i] = el;
  };

  return { active, setActive, onKeyDown, tabRef };
}
