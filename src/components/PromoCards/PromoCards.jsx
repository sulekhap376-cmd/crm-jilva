import { ArrowRightIcon } from '../Icons';
import './PromoCards.css';

// Two illustrated call-to-action blocks ("Don't Miss Customization Webinar" / "Get Your Sales Teams…").
// cards = [{ id, title, text, image, button: { label, href }, variant: 'primary' | 'accent' }]
function PromoCards({ cards }) {
  return (
    <section className="promo" aria-label="Events and resources">
      <div className="container promo__grid">
        {cards.map((card) => (
          <article key={card.id} className={`promo-card promo-card--${card.variant}`}>
            <div className="promo-card__media">
              <img src={card.image} alt="" width="500" height="400" loading="lazy" />
            </div>

            <div className="promo-card__body">
              <h2 className="promo-card__title">{card.title}</h2>
              <p className="promo-card__text">{card.text}</p>
              <a href={card.button.href} className="promo-card__btn">
                {card.button.label}
                <ArrowRightIcon />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PromoCards;
