import AboutText from '../AboutText/AboutText';
import { aboutThree } from '../../data/aboutThreeData';
import './AboutThree.css';

// Home Three about: photo collage on the left (dotted pattern, big photo, round photo with a
// red "16 Years Experience" badge), text + Mission / Story on the right.
function AboutThree() {
  const { subtitle, title, text, features, badge, mainImage, circleImage } = aboutThree;

  return (
    <section className="about-three" aria-labelledby="about-three-title">
      <div className="container about-three__inner">
        <div className="about-three__media">
          <div className="about-three__frame">
            <span className="about-three__dots" aria-hidden="true" />

            <img
              className="about-three__photo"
              src={mainImage.src}
              alt={mainImage.alt}
              width="670"
              height="700"
              loading="lazy"
            />

            <div className="about-three__circle">
              <img src={circleImage.src} alt={circleImage.alt} width="600" height="600" loading="lazy" />

              <p className="about-three__badge">
                <span className="about-three__badge-value">{badge.value}</span>
                <span className="about-three__badge-label">{badge.label}</span>
              </p>
            </div>
          </div>
        </div>

        <AboutText id="about-three-title" subtitle={subtitle} title={title} text={text} features={features} />
      </div>
    </section>
  );
}

export default AboutThree;
