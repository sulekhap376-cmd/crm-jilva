import heroThreeImage from '../assets/images/hero/hero-three.jpg';

// Home Three hero banner (single static banner, no slider).
// The "How Its Work" button plays `heroVideoUrl` from heroData.js.
export const heroThree = {
  image: heroThreeImage,
  subtitle: 'Jilva CRM',
  // each entry starts a new line (long lines still wrap on small screens)
  titleLines: ['Trust Your Sales', 'By Trusted CRM'],
  text: 'Jilva CRM empowers a global network of over 150,000 businesses in 180 countries to engage with customers and grow their revenue',
  primaryBtn: { label: 'Try It Free', href: '/register' },
  secondaryBtn: { label: 'Learn More', href: '/about' },
  videoLabel: 'How Its Work',
};
