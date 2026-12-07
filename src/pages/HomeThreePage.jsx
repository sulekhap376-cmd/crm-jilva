import HeroThree from '../components/HeroThree/HeroThree';
import ServicesThree from '../components/ServicesThree/ServicesThree';

// Home Demo Three (/home-three). Add this page's other sections below the hero.
function HomeThreePage() {
  return (
    <>
      <title>Home Three - Jilva CRM Software</title>
      {/* the see-through header (App: overlayHeaderPages) sits on top of this banner */}
      <HeroThree underHeader />
      <ServicesThree />
    </>
  );
}

export default HomeThreePage;
