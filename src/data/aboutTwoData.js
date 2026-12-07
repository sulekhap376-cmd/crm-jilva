import circlePhoto from '../assets/images/about/about-two-circle.jpg';
import { about } from './aboutData';

// Home Two about section. Heading, text and Mission / Story come from aboutData.js (same as
// Home One's About), so they stay in sync. Only the round photo and the badge are added here.
export const aboutTwo = {
  subtitle: about.subtitle,
  title: about.title,
  text: about.text,
  features: about.features,
  image: { src: circlePhoto, alt: 'Smiling Jilva team member working on a laptop' },
  badge: { value: '16', label: 'Years Experience' },
};
