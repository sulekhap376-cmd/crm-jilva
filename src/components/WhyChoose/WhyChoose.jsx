import SectionTitle from '../SectionTitle/SectionTitle';
import WhyCard from '../WhyCard/WhyCard';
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
            <WhyCard key={card.title} image={card.image} title={card.title} text={card.text} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
