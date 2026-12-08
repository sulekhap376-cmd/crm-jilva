import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import { assistant } from '../../data/assistantData';
import './AssistantSection.css';

// Home Three "Conversational AI For Smarter Selling": white card (heading, 3 features split by
// lines, "Join Offer" button) next to a tall photo of the same height.
function AssistantSection() {
  const { subtitle, title, features, button, image } = assistant;

  return (
    <section className="assistant" aria-labelledby="assistant-title">
      <div className="container assistant__inner">
        <div className="assistant__card">
          <SectionTitle
            id="assistant-title"
            align="left"
            className="assistant__heading"
            subtitle={subtitle}
            title={title}
          />

          <ul className="assistant__features">
            {features.map((feature) => (
              <li key={feature.title} className="assistant__feature">
                <img className="assistant__icon" src={feature.icon} alt="" width="65" height="65" />
                <div>
                  <h3 className="assistant__feature-title">{feature.title}</h3>
                  <p className="assistant__feature-text">{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="assistant__footer">
            <a href={button.href} className="assistant__btn">
              {button.label}
              <ArrowRightIcon />
            </a>
          </div>
        </div>

        <div className="assistant__media">
          <img src={image.src} alt={image.alt} width="595" height="900" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default AssistantSection;
