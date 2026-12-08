import PageBanner from '../components/PageBanner/PageBanner';
import About from '../components/About/About';
import Brands from '../components/Brands/Brands';
import Team from '../components/Team/Team';
import WhyChoose from '../components/WhyChoose/WhyChoose';
import PromoCards from '../components/PromoCards/PromoCards';
import { aboutBanner } from '../data/aboutPageData';
import { promoCards } from '../data/contactData';

// About Us page (/about): banner, Home One about section, client logos, team slider,
// "Why We’re Awesome CRM?" cards and the webinar / remote-ready promo cards.
function AboutPage() {
  return (
    <>
      <title>About Us - Jilva CRM Software</title>
      <PageBanner {...aboutBanner} />
      <About />
      <Brands />
      <Team />
      <WhyChoose />
      <PromoCards cards={promoCards} />
    </>
  );
}

export default AboutPage;
