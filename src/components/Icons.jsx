// Inline SVG icons (no icon library needed). All scale with font-size via 1em.
const base = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export const ChevronDownIcon = (props) => (
  <svg {...base} strokeWidth="2.5" {...props}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeftIcon = (props) => (
  <svg {...base} strokeWidth="2.6" {...props}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronUpIcon = (props) => (
  <svg {...base} strokeWidth="2.5" {...props}>
    <path d="m18 15-6-6-6 6" />
  </svg>
);

export const ArrowLeftIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
);

export const ArrowRightIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PlayIcon = (props) => (
  <svg {...base} stroke="none" fill="currentColor" {...props}>
    <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
  </svg>
);

export const SearchIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <circle cx="11" cy="11" r="7.5" />
    <path d="m21 21-4.7-4.7" />
    <path d="M11 7a4 4 0 0 1 4 4" />
  </svg>
);

export const PhoneIcon = (props) => (
  <svg {...base} strokeWidth="2" {...props}>
    <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94" />
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MenuIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const CloseIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const CheckCircleIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m7.5 12.5 3 3 6-6.5" />
  </svg>
);

export const AlertCircleIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 7.5V13M12 16.5h.01" />
  </svg>
);

export const SunIcon = (props) => (
  <svg {...base} strokeWidth="2.2" stroke="#f5a623" {...props}>
    <circle cx="12" cy="12" r="4.5" fill="#ffd23f" />
    <path d="M12 1.5v2.2M12 20.3v2.2M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M1.5 12h2.2M20.3 12h2.2M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5" />
  </svg>
);

export const MoonIcon = (props) => (
  <svg {...base} strokeWidth="2" stroke="#1458d6" fill="#1458d6" {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

/* ---------- Social brand icons (filled glyphs) ---------- */
const brand = { ...base, stroke: 'none', fill: 'currentColor' };

export const TwitterIcon = (props) => (
  <svg {...brand} {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

export const YoutubeIcon = (props) => (
  <svg {...brand} fillRule="evenodd" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02l5.75-3.27-5.75-3.27z" />
  </svg>
);

export const FacebookIcon = (props) => (
  <svg {...brand} {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const LinkedinIcon = (props) => (
  <svg {...brand} {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const InstagramIcon = (props) => (
  <svg {...base} strokeWidth="2.2" {...props}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

export const TiktokIcon = (props) => (
  <svg {...brand} {...props}>
    <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8.2 8.2 0 0 0 4.8 1.5V6.7a4.8 4.8 0 0 1-4.8-4.7z" />
  </svg>
);

export const ChevronsRightIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <path d="m6 17 5-5-5-5M13 17l5-5-5-5" />
  </svg>
);

export const UserIcon = (props) => (
  <svg {...base} strokeWidth="2.2" {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

export const MailIcon = (props) => (
  <svg {...base} strokeWidth="2.2" {...props}>
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <path d="m3 6.5 9 6.5 9-6.5" />
  </svg>
);

export const LockIcon = (props) => (
  <svg {...base} strokeWidth="2.2" {...props}>
    <rect x="4" y="10.5" width="16" height="10.5" rx="2" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
  </svg>
);

export const CheckIcon = (props) => (
  <svg {...base} strokeWidth="2.6" {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const InfoIcon = (props) => (
  <svg {...base} strokeWidth="2.4" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 11v5.5M12 7.5h.01" />
  </svg>
);
