import SectionTitle from '../SectionTitle/SectionTitle';
import { awards, awardsIntro, laurels } from '../../data/awardsData';
import './Awards.css';

// "Critics And Highly Rated By Users": 4 certificate cards, each with its award name between
// two laurel branches.
function Awards() {
  return (
    <section className="awards" aria-labelledby="awards-title">
      <div className="container">
        <SectionTitle id="awards-title" className="awards__heading" {...awardsIntro} />

        <ul className="awards__grid">
          {awards.map((award) => (
            <li key={award.caption} className="award">
              <div className="award__media">
                <img src={award.image} alt={`Certificate: ${award.caption}`} width="510" height="360" loading="lazy" />
              </div>

              <p className="award__caption">
                <img className="award__laurel award__laurel--left" src={laurels.left} alt="" width="28" height="56" />
                <span>{award.caption}</span>
                <img className="award__laurel award__laurel--right" src={laurels.right} alt="" width="28" height="56" />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Awards;
