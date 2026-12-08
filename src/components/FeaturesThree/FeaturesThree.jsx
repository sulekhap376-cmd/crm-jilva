import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import { featuresThree } from '../../data/featuresThreeData';
import './FeaturesThree.css';

// Home Three "Keep Up The Sales Remote Features": dark photo background (fixed on desktop),
// heading + highlights on the left, 3 staggered cards on the right. On hover a white panel
// slides down from the top of the card.
function FeaturesThree() {
  const { subtitle, title, text, items, highlights, background } = featuresThree;

  return (
    <section
      className="features-three"
      style={{ '--features-three-bg': `url(${background})` }}
      aria-labelledby="features-three-title"
    >
      <div className="container features-three__inner">
        <div className="features-three__content">
          <SectionTitle
            id="features-three-title"
            align="left"
            className="features-three__heading"
            subtitle={subtitle}
            title={title}
            text={text}
          />

          <ul className="features-three__highlights">
            {highlights.map((item) => (
              <li key={item}>
                <ArrowRightIcon className="features-three__arrow" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul className="features-three__cards">
          {items.map((item) => (
            <li key={item.title} className="ft-card">
              <img className="ft-card__icon" src={item.icon} alt="" width="40" height="40" />
              <h3 className="ft-card__title">{item.title}</h3>
              <p className="ft-card__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FeaturesThree;
