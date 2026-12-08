import SectionTitle from '../SectionTitle/SectionTitle';
import './AboutText.css';

// Text column shared by the Home Two and Home Three about sections:
// "About Jilva" heading + intro, then Our Mission / Our Story with their icons.
function AboutText({ id, subtitle, title, text, features }) {
  return (
    <div className="about-text">
      <SectionTitle
        id={id}
        align="left"
        className="about-text__heading"
        subtitle={subtitle}
        title={title}
        text={text}
      />

      <ul className="about-text__features">
        {features.map((feature) => (
          <li key={feature.title} className="about-text__feature">
            <img src={feature.icon} alt="" width="35" height="35" className="about-text__feature-icon" />
            <div>
              <h3 className="about-text__feature-title">{feature.title}</h3>
              <p className="about-text__feature-text">{feature.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AboutText;
