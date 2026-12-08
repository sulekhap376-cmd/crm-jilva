import AboutText from '../AboutText/AboutText';
import { aboutTwo } from '../../data/aboutTwoData';
import './AboutTwo.css';

// Home Two about: text + Mission / Story on the left, round photo with a blue
// "16 Years Experience" badge on the right.
function AboutTwo() {
  const { subtitle, title, text, features, image, badge } = aboutTwo;

  return (
    <section className="about-two" aria-labelledby="about-two-title">
      <div className="container about-two__inner">
        <AboutText id="about-two-title" subtitle={subtitle} title={title} text={text} features={features} />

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
