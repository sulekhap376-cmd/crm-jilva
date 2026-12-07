import { useEffect, useRef, useState } from 'react';
import { stats } from '../../data/statsData';
import './Stats.css';

const DURATION = 2000; // ms for the count-up

// Count up only where it's supported and wanted; otherwise show the final numbers straight away
const canAnimate = () =>
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const format = (n) => n.toLocaleString('en-US');

// Blue strip with 4 counters (icon | label + number)
function Stats() {
  const sectionRef = useRef(null);
  const [animate] = useState(canAnimate);
  const [progress, setProgress] = useState(animate ? 0 : 1); // 0 → 1 over the count-up

  useEffect(() => {
    if (!animate) return undefined;
    let frame;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / DURATION);
        setProgress(1 - (1 - t) ** 3); // ease-out: fast start, gentle finish
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // start once, the first time the strip is properly on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate]);

  return (
    <section ref={sectionRef} className="stats" aria-label="Jilva in numbers">
      <div className="container">
        <ul className="stats__grid">
          {stats.map((item) => (
            <li key={item.label} className="stat">
              <img className="stat__icon" src={item.icon} alt="" width="65" height="65" />
              <div>
                <p className="stat__label">{item.label}</p>
                <p className="stat__number">
                  {/* animated digits are hidden from screen readers; they get the final value */}
                  <span aria-hidden="true">
                    {format(Math.round(item.value * progress))} {item.suffix}
                  </span>
                  <span className="visually-hidden">
                    {format(item.value)} {item.suffix}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Stats;
