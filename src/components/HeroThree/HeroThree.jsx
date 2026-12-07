import { useCallback, useState } from 'react';
import { heroThree } from '../../data/heroThreeData';
import { heroVideoUrl } from '../../data/heroData';
import { ArrowRightIcon, PlayIcon } from '../Icons';
import VideoModal from '../VideoModal/VideoModal';
import './HeroThree.css';

// Home Three hero: photo background (fixed / parallax on desktop), text on the left,
// "How Its Work" bottom-right, thin outline shapes and a wavy bottom edge.
// underHeader: the see-through header sits on top of the banner – push the text down by its height.
function HeroThree({ underHeader = false }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const closeVideo = useCallback(() => setVideoOpen(false), []);
  const { image, subtitle, titleLines, text, primaryBtn, secondaryBtn, videoLabel } = heroThree;

  return (
    <section
      className={`hero-three${underHeader ? ' hero-three--under-header' : ''}`}
      style={{ '--hero-three-image': `url(${image})` }}
      aria-labelledby="hero-three-title"
    >
      {/* thin rounded-square outlines (decoration) */}
      <svg className="hero-three__shape hero-three__shape--white" viewBox="0 0 520 520" aria-hidden="true">
        <rect x="60" y="60" width="400" height="400" rx="36" transform="rotate(18 260 260)" />
      </svg>
      <svg className="hero-three__shape hero-three__shape--blue" viewBox="0 0 620 620" aria-hidden="true">
        <rect x="70" y="70" width="480" height="480" rx="40" transform="rotate(24 310 310)" />
      </svg>

      <div className="container">
        <div className="hero-three__content">
          <span className="hero-three__subtitle">{subtitle}</span>
          <h1 id="hero-three-title" className="hero-three__title">
            {titleLines.map((line, i) => (
              // the space keeps the words apart for screen readers; <br /> breaks the line visually
              <span key={line}>
                {i > 0 && (
                  <>
                    {' '}
                    <br />
                  </>
                )}
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-three__text">{text}</p>

          <div className="hero-three__actions">
            <a href={primaryBtn.href} className="hero-three__btn hero-three__btn--primary">
              {primaryBtn.label}
              <ArrowRightIcon />
            </a>
            <a href={secondaryBtn.href} className="hero-three__btn hero-three__btn--outline">
              {secondaryBtn.label}
              <ArrowRightIcon />
            </a>
          </div>

          {/* pinned bottom-right of the banner on desktop, under the buttons on smaller screens */}
          <button type="button" className="hero-three__video" onClick={() => setVideoOpen(true)}>
            <span className="hero-three__play">
              <PlayIcon />
            </span>
            {videoLabel}
          </button>
        </div>
      </div>

      {/* wavy bottom edge: three soft humps in the page colour */}
      <svg className="hero-three__wave" viewBox="0 0 1920 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 C300 0 520 40 615 110 C700 85 850 80 950 80 C1050 80 1200 85 1285 110 C1400 70 1550 52 1700 52 C1800 52 1880 62 1920 75 L1920 120 L0 120 Z" />
      </svg>

      <VideoModal
        open={videoOpen}
        videoUrl={heroVideoUrl}
        onClose={closeVideo}
        title="How Jilva CRM works"
      />
    </section>
  );
}

export default HeroThree;
