import SectionTitle from '../SectionTitle/SectionTitle';
import { ArrowRightIcon } from '../Icons';
import TrialForm from './TrialForm';
import { join, joinPhoto } from '../../data/joinData';
import logoWhite from '../../assets/images/logo-dark.png'; // red icon + white "Jilva" text
import './Join.css';

const format = (n) => n.toLocaleString('en-US');

// "Join / free trial" section: dark photo band (logo, headline, 2 buttons), then the blue free-trial
// form and a second panel, both overlapping the band's bottom edge.
// variant:
//   'stats' – Home Three: headline left, buttons right, white "Trust Your Sales" card with numbers
//   'photo' – Home One: everything centred, a photo next to the form
function Join({ variant = 'stats' }) {
  const isPhoto = variant === 'photo';
  const { background, buttons, support } = join;
  const title = isPhoto ? joinPhoto.title : join.title;
  const form = isPhoto ? { ...join.form, subtitle: joinPhoto.formSubtitle } : join.form;

  return (
    <section className={`join join--${variant}`} aria-labelledby="join-title">
      <div className="join__band" style={{ '--join-bg': `url(${background})` }}>
        <div className="container join__top">
          <div className="join__intro">
            <a href="/" className="join__logo" aria-label="Jilva home">
              <img src={logoWhite} alt="Jilva" width="150" height="60" />
            </a>
            <h2 id="join-title" className="join__title">
              {title}
            </h2>
          </div>

          <div className="join__actions">
            {buttons.map((btn) => (
              <a key={btn.label} href={btn.href} className={`join__btn join__btn--${btn.variant}`}>
                {btn.label}
                <ArrowRightIcon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="join__cards">
          <TrialForm {...form} />

          {isPhoto ? (
            <div className="join-photo">
              <img src={joinPhoto.photo.src} alt={joinPhoto.photo.alt} width="700" height="665" loading="lazy" />
            </div>
          ) : (
            <div className="join-support">
              <SectionTitle
                align="left"
                className="join-support__heading"
                subtitle={support.subtitle}
                title={support.title}
                text={support.text}
              />

              <ul className="join-support__stats">
                {support.stats.map((item) => (
                  <li key={item.label} className="join-stat">
                    <img className="join-stat__icon" src={item.icon} alt="" width="65" height="65" />
                    <div>
                      <p className="join-stat__label">{item.label}</p>
                      <p className="join-stat__number">
                        {format(item.value)} {item.suffix}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Join;
