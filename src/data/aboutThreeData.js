import mainPhoto from '../assets/images/about/about-three-main.jpg';
import circlePhoto from '../assets/images/about/about-two-circle.jpg';
import { about } from './aboutData';

// Home Three about section. Heading, text, Mission / Story and the "16 Years Experience" badge
// come from aboutData.js (shared with Home One / Home Two). Only the photo collage is added here.
export const aboutThree = {
  subtitle: about.subtitle,
  title: about.title,
  text: about.text,
  features: about.features,
  badge: about.experience,
  mainImage: { src: mainPhoto, alt: 'Jilva team working together on laptops around a table' },
  circleImage: { src: circlePhoto, alt: 'Smiling Jilva team member working on a laptop' },
};
