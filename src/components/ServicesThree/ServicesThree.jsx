import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import { useLoopSlider } from '../../hooks/useLoopSlider';
import { servicesIntro, SERVICES_AUTOPLAY_MS } from '../../data/servicesData';
import { servicesThree } from '../../data/servicesThreeData';
import blob from '../../assets/images/services/card-blob.png';
import './ServicesThree.css';

const TRANSITION_MS = 600; // keep in sync with .services-three__track transition

// Home Three "Powerful Better Together": white cards with a soft grey blob, endless slider
// that autoplays one card at a time (3 / 2 / 1 cards visible by screen size).
function ServicesThree() {
  const { slides, index, instant, active, total, show, carouselProps, viewportProps } = useLoopSlider(
    servicesThree,
    { autoplayMs: SERVICES_AUTOPLAY_MS, transitionMs: TRANSITION_MS }
  );

  return (
    <section className="services-three" aria-labelledby="services-three-title">
      <div className="container">
        <SectionTitle id="services-three-title" {...servicesIntro} />

        <div
          className="services-three__carousel"
          aria-roledescription="carousel"
          aria-label="Jilva products"
          {...carouselProps}
        >
          <div className="services-three__viewport" {...viewportProps}>
            <div
              className={`services-three__track${instant ? ' is-instant' : ''}`}
              style={{ '--index': index }}
            >
              {slides.map(({ item, pos, key, real }) => (
                <div key={key} className="services-three__slide" aria-hidden={real ? undefined : true}>
                  <article
                    className="soft-card"
                    // keyboard users: bring the focused card into view
                    onFocus={real && pos !== active ? () => show(pos) : undefined}
                  >
                    <img className="soft-card__blob" src={blob} alt="" width="260" height="330" />
                    <img className="soft-card__icon" src={item.icon} alt="" width="65" height="60" />

                    <h3 className="soft-card__title">{item.title}</h3>
                    <p className="soft-card__text">{item.text}</p>

                    <ul className="soft-card__features">
                      {item.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>

                    <a href={item.button.href} className="soft-card__btn" tabIndex={real ? undefined : -1}>
                      {item.button.label}
                      <span className="visually-hidden"> – {item.title}</span>
                      <ArrowRightIcon />
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <div className="services-three__dots">
              {servicesThree.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  className={`services-three__dot${i === active ? ' is-active' : ''}`}
                  aria-label={`Show ${service.title}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => i !== active && show(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ServicesThree;
