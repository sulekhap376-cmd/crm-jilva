import './WhyCard.css';

// Photo card with its title on the photo; hover (or keyboard focus / tap) turns it into a white
// panel with the description. Used by Why Choose Us on Home One (grid) and Home Three (slider).
// focusable: false for the hidden duplicate cards of a looping slider.
function WhyCard({ image, title, text, focusable = true, onFocus }) {
  return (
    // tabIndex: keyboard (and tap) users can reveal the description too
    <article className="why-card" tabIndex={focusable ? 0 : -1} onFocus={onFocus}>
      <img className="why-card__img" src={image} alt="" width="510" height="400" loading="lazy" />
      <h3 className="why-card__title">{title}</h3>

      <div className="why-card__back">
        <p className="why-card__back-title" aria-hidden="true">
          {title}
        </p>
        <p className="why-card__text">{text}</p>
      </div>
    </article>
  );
}

export default WhyCard;
