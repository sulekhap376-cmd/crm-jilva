import { useCallback, useEffect, useRef, useState } from 'react';
import { heroSlides, heroVideoUrl, HERO_AUTOPLAY_MS } from '../../data/heroData';
import shape from '../../assets/images/hero/hero-shape.png';
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from '../Icons';
import VideoModal from '../VideoModal/VideoModal';
import './Hero.css';

const SWIPE_THRESHOLD = 50;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const touchStartX = useRef(null);
  const total = heroSlides.length;

  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  // Autoplay – restarts after every slide change, stops while hovered / focused / video open
  useEffect(() => {
    if (paused || videoOpen || total < 2 || prefersReducedMotion()) return undefined;
    const timer = setTimeout(next, HERO_AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, paused, videoOpen, total, next]);

  const handleTouchStart = (e) => {
    if (videoOpen) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > SWIPE_THRESHOLD) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  const handleKeyDown = (e) => {
    if (videoOpen) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      <div className="hero__slides" aria-live={paused ? 'polite' : 'off'}>
        {heroSlides.map((slide, i) => {
          const isActive = i === active;
          const Title = i === 0 ? 'h1' : 'h2';

          return (
            <div
              key={slide.id}
              className={`hero__slide${isActive ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              <div className="hero__bg" style={{ backgroundImage: `url(${slide.image})` }} />
              <div className="hero__overlay" />

              <div className="hero__container">
                <div className="hero__content">
                  <span className="hero__subtitle">{slide.subtitle}</span>
                  <Title className="hero__title">{slide.title}</Title>
                  <p className="hero__text">{slide.text}</p>

                  <div className="hero__actions">
                    <a href={slide.primaryBtn.href} className="hero__btn">
                      {slide.primaryBtn.label}
                      <ArrowRightIcon />
                    </a>

                    <button
                      type="button"
                      className="hero__video-btn"
                      onClick={() => setVideoOpen(true)}
                    >
                      <span className="hero__play">
                        <PlayIcon />
                      </span>
                      How Its Work
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <img src={shape} alt="" className="hero__shape" aria-hidden="true" />

      {total > 1 && (
        <div className="hero__nav">
          <button type="button" className="hero__nav-btn" onClick={prev} aria-label="Previous slide">
            <ArrowLeftIcon /> Prev
          </button>
          <span className="hero__nav-divider" aria-hidden="true" />
          <button type="button" className="hero__nav-btn" onClick={next} aria-label="Next slide">
            Next <ArrowRightIcon />
          </button>
        </div>
      )}

      <VideoModal
        open={videoOpen}
        videoUrl={heroVideoUrl}
        onClose={closeVideo}
        title="How Jilva CRM works"
      />
    </section>
  );
}

export default Hero;
