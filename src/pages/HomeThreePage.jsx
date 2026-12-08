import HeroThree from '../components/HeroThree/HeroThree';
import ServicesThree from '../components/ServicesThree/ServicesThree';
import AboutThree from '../components/AboutThree/AboutThree';
import Join from '../components/Join/Join';
import Platform from '../components/Platform/Platform';
import WhyChooseThree from '../components/WhyChooseThree/WhyChooseThree';
import AssistantSection from '../components/AssistantSection/AssistantSection';
import Pricing from '../components/Pricing/Pricing';
import FeaturesThree from '../components/FeaturesThree/FeaturesThree';
import PromoCards from '../components/PromoCards/PromoCards';
import Brands from '../components/Brands/Brands';
import { promoCards } from '../data/contactData';

// Home Demo Three (/home-three). Add this page's other sections below the hero.
function HomeThreePage() {
  return (
    <>
      <title>Home Three - Jilva CRM Software</title>
      {/* the see-through header (App: pageLayout) sits on top of this banner */}
      <HeroThree underHeader />
      <ServicesThree />
      <AboutThree />
      <Join />
      <Platform variant="red" />
      <WhyChooseThree />
      <AssistantSection />
      <Pricing />
      <FeaturesThree />
      {/* same webinar / remote-ready cards as the Contact page */}
      <PromoCards cards={promoCards} />
      {/* same scrolling client logos as Home One, on a light pink band */}
      <Brands variant="tint" />
    </>
  );
}

export default HomeThreePage;
