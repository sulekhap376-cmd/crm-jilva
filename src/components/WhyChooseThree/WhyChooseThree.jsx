import SectionTitle from '../SectionTitle/SectionTitle';
import WhyCard from '../WhyCard/WhyCard';
import { useLoopSlider } from '../../hooks/useLoopSlider';
import { whyChoose } from '../../data/whyChooseData';
import './WhyChooseThree.css';

const AUTOPLAY_MS = 4000;
const TRANSITION_MS = 600; // keep in sync with .why-three__track transition

// Home Three "Why We’re Awesome CRM?": dark city background (fixed on desktop), heading on the left,
// endless card slider on the right that autoplays one card at a time. Cards and their hover panel
// are shared with Home One (WhyCard).
function WhyChooseThree() {
  const { subtitle, title, text, threeBackground, cards } = whyChoose;
  const { slides, index, instant, active, total, show, carouselProps, viewportProps } = useLoopSlider(cards, {
    autoplayMs: AUTOPLAY_MS,
    transitionMs: TRANSITION_MS,
  });

  return (
    <section
      className="why-three"
      style={{ '--why-three-bg': `url(${threeBackground})` }}
      aria-labelledby="why-three-title"
    >
      <div className="why-three__inner">
        <SectionTitle
          id="why-three-title"
          align="right"
          className="why-three__heading"
          subtitle={subtitle}
          title={title}
          text={text}
        />

        <div
          className="why-three__carousel"
          aria-roledescription="carousel"
          aria-label="Reasons to choose Jilva"
          {...carouselProps}
        >
          <div className="why-three__viewport" {...viewportProps}>
            <div
              className={`why-three__track${instant ? ' is-instant' : ''}`}
              style={{ '--index': index }}
            >
              {slides.map(({ item, pos, key, real }) => (
                <div key={key} className="why-three__slide" aria-hidden={real ? undefined : true}>
                  <WhyCard
                    image={item.image}
                    title={item.title}
                    text={item.text}
                    focusable={real}
                    // keyboard users: bring the focused card into view
                    onFocus={real && pos !== active ? () => show(pos) : undefined}
                  />
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <div className="why-three__dots">
              {cards.map((card, i) => (
                <button
                  key={card.title}
                  type="button"
                  className={`why-three__dot${i === active ? ' is-active' : ''}`}
                  aria-label={`Show ${card.title}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => i !== active && show(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseThree;
