import SectionTitle from '../SectionTitle/SectionTitle';
import { teamIntro, teamMembers } from '../../data/aboutPageData';
import './Team.css';

// "Our Expert Team": grid of photo cards. Hover a card (or tab / tap onto it) and a blue panel
// with the social links, name and role flips up from the bottom of the photo.
function Team({ members = teamMembers, intro = teamIntro }) {
  return (
    <section className="team" aria-labelledby="team-title">
      <div className="container">
        <SectionTitle id="team-title" subtitle={intro.subtitle} title={intro.title} text={intro.text} />

        <ul className="team__grid">
          {members.map((member) => (
            <li key={member.name} className="team__item">
              {/* tabIndex: keyboard (and tap) users can open the panel too */}
              <article className="team-card" tabIndex={0}>
                <img
                  className="team-card__img"
                  src={member.image}
                  alt={member.name}
                  width="500"
                  height="500"
                  loading="lazy"
                />

                <div className="team-card__panel">
                  <ul className="team-card__socials">
                    {member.socials.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a className="team-card__social" href={href} aria-label={label}>
                          <Icon />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Team;
