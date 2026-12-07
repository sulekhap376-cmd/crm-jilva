import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon, ChevronsRightIcon } from '../Icons';
import { useTabs } from '../../hooks/useTabs';
import { enterpriseIntro, enterpriseTabs } from '../../data/enterpriseData';
import './Enterprise.css';

// "We Accompany On Steps": 6 icon cards (tabs) above a white panel (photo | text)
function Enterprise() {
  const { active, setActive, onKeyDown, tabRef } = useTabs(enterpriseTabs.length);
  const tab = enterpriseTabs[active];

  return (
    <section className="enterprise" aria-labelledby="enterprise-title">
      <div className="container">
        <SectionTitle id="enterprise-title" className="enterprise__heading" {...enterpriseIntro} />

        <div
          className="enterprise__tabs"
          role="tablist"
          aria-label="Jilva solutions by industry"
          onKeyDown={onKeyDown}
        >
          {enterpriseTabs.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.id}
                ref={tabRef(i)}
                type="button"
                role="tab"
                id={`enterprise-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="enterprise-panel"
                tabIndex={selected ? 0 : -1}
                className={`enterprise__tab${selected ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <img src={item.icon} alt="" width="40" height="40" className="enterprise__tab-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id="enterprise-panel"
          className="enterprise__panel"
          role="tabpanel"
          aria-labelledby={`enterprise-tab-${tab.id}`}
        >
          {/* key replays the fade-in on every tab change */}
          <div className="enterprise__panel-inner" key={tab.id}>
            <div className="enterprise__media">
              <img src={tab.image.src} alt={tab.image.alt} width="510" height="400" loading="lazy" />
            </div>

            <div className="enterprise__content">
              <h3 className="enterprise__title">{tab.title}</h3>
              <p className="enterprise__text">{tab.text}</p>

              <ul className="enterprise__points">
                {tab.points.map((point) => (
                  <li key={point}>
                    <ChevronsRightIcon className="enterprise__point-icon" />
                    {point}
                  </li>
                ))}
              </ul>

              <a href={tab.link.href} className="enterprise__link">
                {tab.link.label}
                <span className="visually-hidden"> about {tab.title}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Enterprise;
