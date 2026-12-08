import { brands } from '../../data/brandsData';
import './Brands.css';

// One "set" repeats the logos so it is always wider than the screen (even on 4K);
// the track holds two sets and slides left by exactly one set for a seamless loop.
const COPIES_PER_SET = 2;
const set = Array.from({ length: COPIES_PER_SET }, () => brands).flat();
const track = [...set, ...set];

// variant: 'plain' (Home One, page background) or 'tint' (Home Three: light pink background + red bottom line)
function Brands({ variant = 'plain' }) {
  return (
    <section className={`brands${variant === 'tint' ? ' brands--tint' : ''}`} aria-label="Our clients">
      <div className="brands__viewport">
        <ul className="brands__track">
          {track.map((brand, i) => {
            const isCopy = i >= brands.length; // only the first round is read by screen readers
            return (
              <li key={i} className="brands__item" aria-hidden={isCopy || undefined}>
                <img
                  src={brand.logo}
                  alt={isCopy ? '' : brand.name}
                  width={brand.width}
                  height={brand.height}
                  className="brands__logo"
                  draggable="false"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Brands;
