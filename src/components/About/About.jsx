import SectionTitle from '../SectionTitle/SectionTitle';
import { about } from '../../data/aboutData';
import dots from '../../assets/images/about/dots.png';
import curve from '../../assets/images/about/curve-shape.png';
import './About.css';

function About() {
  const { images, features, founder } = about;

  return (
    <section className="about" aria-labelledby="about-title">
      {/* decorative red curves on the right edge (large screens only) */}
      <img className="about__curve" src={curve} alt="" aria-hidden="true" width="211" height="574" />

      <div className="about__inner">
        {/* Left: overlapping photos */}
        <div className="about__media">
          <img className="about__dots" src={dots} alt="" aria-hidden="true" width="170" height="435" />
          <img
            className="about__img about__img--main"
            src={images.main.src}
            alt={images.main.alt}
            width={images.main.width}
            height={images.main.height}
            loading="lazy"
          />
          <img
            className="about__img about__img--small"
            src={images.small.src}
            alt={images.small.alt}
            width={images.small.width}
            height={images.small.height}
            loading="lazy"
          />
        </div>

        {/* Right: text */}
        <div className="about__content">
          <SectionTitle
            id="about-title"
            align="left"
            className="about__title"
            subtitle={about.subtitle}
            title={about.title}
            text={about.text}
          />

          <ul className="about__features">
            {features.map((feature) => (
              <li key={feature.title} className="about__feature">
                <img src={feature.icon} alt="" width="35" height="35" className="about__feature-icon" />
                <div>
                  <h3 className="about__feature-title">{feature.title}</h3>
                  <p className="about__feature-text">{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="about__founder">
            <img
              src={founder.signature}
              alt={`${founder.name}'s signature`}
              width="150"
              height="40"
              className="about__signature"
            />
            <div>
              <p className="about__founder-name">{founder.name}</p>
              <p className="about__founder-role">{founder.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
