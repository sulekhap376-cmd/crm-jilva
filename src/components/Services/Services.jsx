import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import { useLoopSlider } from '../../hooks/useLoopSlider';
import { services, servicesIntro, SERVICES_AUTOPLAY_MS } from '../../data/servicesData';
import pattern from '../../assets/images/services/card-pattern.png';
import './Services.css';

const TRANSITION_MS = 600; // keep in sync with .services__track transition in Services.css

function Services() {
  const { slides, index, instant, active, total, show, carouselProps, viewportProps } = useLoopSlider(
    services,
    { autoplayMs: SERVICES_AUTOPLAY_MS, transitionMs: TRANSITION_MS }
  );

  return (
    <section className="services" aria-labelledby="services-title">
      {/* Decorative circuit lines in the bottom-right corner of the section */}
      <img className="services__shape" src={pattern} alt="" aria-hidden="true" width="380" height="240" />

      <div className="container services__container">
        <SectionTitle id="services-title" {...servicesIntro} />

        <div
          className="services__carousel"
          aria-roledescription="carousel"
          aria-label="Jilva products"
          {...carouselProps}
        >
          <div className="services__viewport" {...viewportProps}>
            <div
              className={`services__track${instant ? ' is-instant' : ''}`}
              style={{ '--index': index }}
            >
              {slides.map(({ item: slide, pos, key, real }) => (
                <div key={key} className="services__slide" aria-hidden={real ? undefined : true}>
                  <article
                    className="service-card"
                    // keyboard users: bring the focused card into view
                    onFocus={real && pos !== active ? () => show(pos) : undefined}
                  >
                    <div className="service-card__icon">
                      <img src={slide.icon} alt="" width="80" height="60" />
                    </div>

                    <h3 className="service-card__title">{slide.title}</h3>
                    <p className="service-card__text">{slide.text}</p>

                    <ul className="service-card__features">
                      {slide.features.map((feature) => (
                        <li key={feature}>
                          <ArrowRightIcon />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a href={slide.button.href} className="service-card__btn" tabIndex={real ? undefined : -1}>
                      <ArrowRightIcon />
                      {slide.button.label}
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <div className="services__dots">
              {services.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  className={`services__dot${i === active ? ' is-active' : ''}`}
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

export default Services;
