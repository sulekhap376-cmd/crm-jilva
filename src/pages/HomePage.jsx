import Hero from '../components/Hero/Hero';
import Brands from '../components/Brands/Brands';
import Services from '../components/Services/Services';
import About from '../components/About/About';
import Features from '../components/Features/Features';
import Platform from '../components/Platform/Platform';
import WhyChoose from '../components/WhyChoose/WhyChoose';
import Stats from '../components/Stats/Stats';
import Enterprise from '../components/Enterprise/Enterprise';
import Join from '../components/Join/Join';
import Awards from '../components/Awards/Awards';

function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <Services />
      <About />
      {/* overlapDark: the card's bottom sits on a dark band */}
      <Features overlapDark />
      <Platform />
      {/* add `overlapPrevious` (and drop Features' overlapDark) if WhyChoose ever comes right after Features */}
      <WhyChoose />
      <Stats />
      <Enterprise />
      {/* same free-trial section as Home Three, centred with a photo */}
      <Join variant="photo" />
      <Awards />
    </>
  );
}

export default HomePage;
