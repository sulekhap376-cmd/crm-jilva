import { useCallback, useState } from 'react';
import { heroTwo } from '../../data/heroTwoData';
import { heroVideoUrl } from '../../data/heroData';
import { ArrowRightIcon, PlayIcon } from '../Icons';
import VideoModal from '../VideoModal/VideoModal';
import './HeroTwo.css';

// Hand-drawn white doodles around the headline (large screens only).
// pathLength="1" lets the CSS "draw" every stroke from 0 → 1.
const SupportDoodle = () => (
  <svg className="hero-two__doodle hero-two__doodle--support" viewBox="0 0 200 200" aria-hidden="true">
    <g transform="rotate(-20 100 60)">
      <ellipse cx="100" cy="60" rx="88" ry="36" pathLength="1" />
      <text x="100" y="68" textAnchor="middle">Support</text>
    </g>
    <path d="M150 88 L188 52" pathLength="1" />
    <path d="M90 105 C95 140 120 165 150 190" pathLength="1" />
    <path d="M150 190 l-5.6 -15 M150 190 l-15.8 -2.7" pathLength="1" />
  </svg>
);

const EmergencyDoodle = () => (
  <svg className="hero-two__doodle hero-two__doodle--emergency" viewBox="0 0 260 240" aria-hidden="true">
    <g transform="rotate(-24 205 115)">
      <ellipse cx="205" cy="115" rx="40" ry="108" pathLength="1" />
    </g>
    <text x="205" y="122" textAnchor="middle" transform="rotate(66 205 115)">
      Emergency
    </text>
    <path d="M168 70 L182 200" pathLength="1" />
    <path d="M150 110 C110 115 70 150 45 200" pathLength="1" />
    <path d="M45 200 l13.3 -8.8 M45 200 l-1 -16" pathLength="1" />
  </svg>
);

const UpArrowDoodle = () => (
  <svg className="hero-two__doodle hero-two__doodle--arrow" viewBox="0 0 60 220" aria-hidden="true">
    <path d="M35 215 C30 150 38 80 30 10" pathLength="1" />
    <path d="M30 10 l-7.2 16.5 M30 10 l10.7 14.5" pathLength="1" />
  </svg>
);

const ManagementDoodle = () => (
  <svg className="hero-two__doodle hero-two__doodle--management" viewBox="0 0 270 120" aria-hidden="true">
    <g transform="rotate(3 135 62)">
      <ellipse cx="135" cy="62" rx="125" ry="46" pathLength="1" />
      <text x="135" y="70" textAnchor="middle">Management</text>
    </g>
  </svg>
);

// Home Two hero: one static banner, content centred over a red-tinted photo, curved bottom edge.
// cardBelow: leave room at the bottom for the next section's card to overlap the banner.
function HeroTwo({ cardBelow = false }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const closeVideo = useCallback(() => setVideoOpen(false), []);
  const { image, subtitle, title, text, primaryBtn, videoLabel } = heroTwo;

  return (
    <section
      className={`hero-two${cardBelow ? ' hero-two--card-below' : ''}`}
      aria-labelledby="hero-two-title"
    >
      <div className="hero-two__bg" style={{ backgroundImage: `url(${image})` }} />

      <SupportDoodle />
      <EmergencyDoodle />
      <UpArrowDoodle />
      <ManagementDoodle />

      {/* page colour rising in a wide arc along the bottom edge */}
      <svg className="hero-two__curve" viewBox="0 0 1920 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150 L0 136 C520 10 1400 10 1920 136 L1920 150 Z" />
      </svg>

      <div className="container hero-two__content">
        <span className="hero-two__subtitle">{subtitle}</span>
        <h1 id="hero-two-title" className="hero-two__title">
          {title}
        </h1>
        <p className="hero-two__text">{text}</p>

        <div className="hero-two__actions">
          <a href={primaryBtn.href} className="hero-two__btn">
            {primaryBtn.label}
            <ArrowRightIcon />
          </a>

          <button type="button" className="hero-two__video-btn" onClick={() => setVideoOpen(true)}>
            <span className="hero-two__play">
              <PlayIcon />
            </span>
            {videoLabel}
          </button>
        </div>
      </div>

      <VideoModal
        open={videoOpen}
        videoUrl={heroVideoUrl}
        onClose={closeVideo}
        title="How Jilva CRM works"
      />
    </section>
  );
}

export default HeroTwo;
