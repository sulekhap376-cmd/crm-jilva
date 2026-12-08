import mainImage from '../assets/images/about/about-main.jpg';
import smallImage from '../assets/images/about/about-small.jpg';
import iconMission from '../assets/images/about/icon-mission.png';
import iconStory from '../assets/images/about/icon-story.png';
import signature from '../assets/images/about/signature.png';

export const about = {
  subtitle: 'About Jilva',
  title: 'We Are Fully Dedicated To Support',
  text: 'There’s this notion that to grow a business, you have to be ruthless But we know there’s a better way to grow',
  images: {
    main: { src: mainImage, alt: 'Jilva team working together at a computer', width: 740, height: 665 },
    small: { src: smallImage, alt: 'Smiling professional working on a laptop with a coffee', width: 565, height: 550 },
  },
  features: [
    {
      icon: iconMission,
      title: 'Our Mission',
      text: 'Ryun ipsum dolor sit ametconsectetuing elit sed do eiusmod tempor incididunt laboret dolore magna aliqua minaquaerat.',
    },
    {
      icon: iconStory,
      title: 'Our Story',
      text: 'Ryun ipsum dolor sit ametconsectetuing elit sed do eiusmod tempor incididunt laboret dolore magna aliqua minaquaerat.',
    },
  ],
  // badge on the Home Two / Home Three about photos
  experience: { value: '16', label: 'Years Experience' },
  founder: {
    signature,
    name: 'Dharmesh Ward',
    role: 'Founder of Jilva',
  },
};
