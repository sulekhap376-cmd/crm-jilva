import SectionTitle from '../SectionTitle/SectionTitle';
import { aboutTwo } from '../../data/aboutTwoData';
import './AboutTwo.css';

// Home Two about: text + Mission / Story on the left, round photo with a blue
// "16 Years Experience" badge on the right.
function AboutTwo() {
  const { subtitle, title, text, features, image, badge } = aboutTwo;

  return (
    <section className="about-two" aria-labelledby="about-two-title">
      <div className="container about-two__inner">
        <div className="about-two__content">
          <SectionTitle
            id="about-two-title"
            align="left"
            className="about-two__heading"
            subtitle={subtitle}
            title={title}
            text={text}
          />

          <ul className="about-two__features">
            {features.map((feature) => (
              <li key={feature.title} className="about-two__feature">
                <img src={feature.icon} alt="" width="35" height="35" className="about-two__feature-icon" />
                <div>
                  <h3 className="about-two__feature-title">{feature.title}</h3>
                  <p className="about-two__feature-text">{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-two__media">
          <img
            className="about-two__photo"
            src={image.src}
            alt={image.alt}
            width="600"
            height="600"
            loading="lazy"
          />

          <p className="about-two__badge">
            <span className="about-two__badge-value">{badge.value}</span>
            <span className="about-two__badge-label">{badge.label}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutTwo;
