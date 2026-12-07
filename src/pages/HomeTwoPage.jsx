import HeroTwo from '../components/HeroTwo/HeroTwo';
import Products from '../components/Products/Products';
import AboutTwo from '../components/AboutTwo/AboutTwo';

// Home Demo Two (/home-two)
function HomeTwoPage() {
  return (
    <>
      <title>Home Two - Jilva CRM Software</title>
      {/* the products card overlaps the hero's curved bottom edge */}
      <HeroTwo cardBelow />
      <Products overlapHero />
      <AboutTwo />
    </>
  );
}

export default HomeTwoPage;
