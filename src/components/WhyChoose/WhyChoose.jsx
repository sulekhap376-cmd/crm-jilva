import SectionTitle from '../SectionTitle/SectionTitle';
import { whyChoose } from '../../data/whyChooseData';
import './WhyChoose.css';

// "Why We’re Awesome CRM?" – dark photo section with 6 photo cards.
// Hover (or keyboard focus / tap) turns a card into a white panel with its description.
// overlapPrevious: slide this section up under the section before it, so that section's
// card (the Features card) hangs over this dark background.
function WhyChoose({ overlapPrevious = false }) {
  const { subtitle, title, text, background, cards } = whyChoose;

  return (
    <section
      className={`why${overlapPrevious ? ' why--under' : ''}`}
      style={{ '--why-bg': `url(${background})` }}
      aria-labelledby="why-title"
    >
      <div className="container">
        <div className="why__header">
          <SectionTitle
            id="why-title"
            align="right"
            className="why__title"
            subtitle={subtitle}
            title={title}
          />
          <p className="why__intro">{text}</p>
        </div>

        <div className="why__grid">
          {cards.map((card) => (
            // tabIndex: keyboard (and tap) users can reveal the description too
            <article key={card.title} className="why-card" tabIndex={0}>
              <img
                className="why-card__img"
                src={card.image}
                alt=""
                width="510"
                height="400"
                loading="lazy"
              />
              <h3 className="why-card__title">{card.title}</h3>

              <div className="why-card__back">
                <p className="why-card__back-title" aria-hidden="true">
                  {card.title}
                </p>
                <p className="why-card__text">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
