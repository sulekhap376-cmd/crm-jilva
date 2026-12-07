import { useEffect, useRef, useState } from 'react';
import { ChevronLeftIcon, MoonIcon, SunIcon } from '../Icons';
import './ThemeToggle.css';

const STORAGE_KEY = 'jilva-theme';

const getInitialTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

// Light / dark switch tucked into a small drawer on the right edge.
// Closed: only an arrow tab shows. Hover (desktop) or tap the arrow (touch) to slide it out.
function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [open, setOpen] = useState(false); // pinned open by clicking / tapping the arrow
  const panelRef = useRef(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable – ignore */
    }
  }, [theme]);

  // Close the pinned drawer when tapping / clicking anywhere else
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!panelRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <div ref={panelRef} className={`theme-switcher${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="theme-switcher__handle"
        aria-label={open ? 'Hide theme switcher' : 'Show theme switcher'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <ChevronLeftIcon />
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        className={`theme-toggle${isDark ? ' is-dark' : ''}`}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
      >
        <span className="theme-toggle__knob">{isDark ? <MoonIcon /> : <SunIcon />}</span>
      </button>
    </div>
  );
}

export default ThemeToggle;
