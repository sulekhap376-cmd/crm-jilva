import SectionTitle from '../SectionTitle/SectionTitle';
import { features } from '../../data/featuresData';
import './Features.css';

// "Jilva Features" – white card with heading, feature boxes and illustration.
// overlapDark: the card's bottom hangs over a dark band (sizes in Features.css: --overlap / --below).
function Features({ overlapDark = false }) {
  const { subtitle, title, text, image, items } = features;

  return (
    <section
      className={`features${overlapDark ? ' features--overlap' : ''}`}
      aria-labelledby="features-title"
    >
      <div className="container">
        <div className="features__card">
          {/* Heading (right-aligned) | divider | intro text */}
          <div className="features__header">
            <SectionTitle
              id="features-title"
              align="right"
              className="features__title"
              subtitle={subtitle}
              title={title}
            />
            <p className="features__intro">{text}</p>
          </div>

          <div className="features__body">
            <ul className="features__list">
              {items.map((item) => (
                <li key={item.title} className="feature-box">
                  <img className="feature-box__icon" src={item.icon} alt="" width="32" height="32" />
                  <div>
                    <h3 className="feature-box__title">{item.title}</h3>
                    <p className="feature-box__text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="features__media">
              <img
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
