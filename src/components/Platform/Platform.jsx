import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import { useTabs } from '../../hooks/useTabs';
import { platformIntro, platformTabs } from '../../data/platformData';
import './Platform.css';

// "Features Selling Easier": tab buttons | photo | tab content.
// On every tab change the photo and the text slide up from the bottom.
// variant: 'blue' (Home One) or 'red' (Home Three) colour for the selected tab.
function Platform({ variant = 'blue' }) {
  const { active, setActive, onKeyDown, tabRef } = useTabs(platformTabs.length);
  const tab = platformTabs[active];

  return (
    <section
      className={`platform${variant === 'red' ? ' platform--red' : ''}`}
      aria-labelledby="platform-title"
    >
      <div className="container">
        <SectionTitle id="platform-title" {...platformIntro} />

        <div className="platform__body">
          <div
            className="platform__tabs"
            role="tablist"
            aria-label="Jilva platform features"
            onKeyDown={onKeyDown}
          >
            {platformTabs.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.id}
                  ref={tabRef(i)}
                  type="button"
                  role="tab"
                  id={`platform-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="platform-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`platform__tab platform__tab--${item.accent}${selected ? ' is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <ArrowRightIcon />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            id="platform-panel"
            className="platform__panel"
            role="tabpanel"
            aria-labelledby={`platform-tab-${tab.id}`}
          >
            {/* All photos are stacked in one spot and cross-fade (also preloads them) */}
            <div className="platform__media">
              {platformTabs.map((item, i) => (
                <img
                  key={item.id}
                  src={item.image.src}
                  alt={i === active ? item.image.alt : ''}
                  aria-hidden={i === active ? undefined : true}
                  className={i === active ? 'is-active' : undefined}
                  width="510"
                  height="450"
                  loading="lazy"
                />
              ))}
            </div>

            {/* key replays the fade-in animation on every tab change */}
            <div className="platform__content" key={tab.id}>
              <h3 className="platform__title">{tab.label}</h3>

              <div className="platform__points">
                {tab.points.map((point, i) => (
                  <div
                    key={point.title}
                    className={`platform__point platform__point--${i === 0 ? 'first' : 'second'}`}
                  >
                    <img src={point.icon} alt="" width="32" height="32" className="platform__point-icon" />
                    <h4 className="platform__point-title">{point.title}</h4>
                    <p className="platform__point-text">{point.text}</p>
                  </div>
                ))}

                <a href={tab.link.href} className="platform__link">
                  <ArrowRightIcon />
                  {tab.link.label}
                  <span className="visually-hidden"> about {tab.label}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Platform;
