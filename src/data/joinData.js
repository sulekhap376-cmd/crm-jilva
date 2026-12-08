import joinBg from '../assets/images/join/join-bg.jpg';
import joinPhotoImage from '../assets/images/join/join-photo.jpg';
import { stats } from './statsData';
import { legalPages } from './contactData';

// Home Three "join" section: dark photo band with a call to action, then the free-trial form
// and the "Trust Your Sales" card overlapping its bottom edge.
const statOrder = ['Customers', 'Employee', 'Professionals', 'User'];

export const join = {
  background: joinBg,
  title: '150,000+ Businesses Who Sell Smarter With CRM',
  buttons: [
    { label: 'Sign Up Free', href: '/register', variant: 'light' },
    { label: 'See All Features', href: '/features', variant: 'outline' },
  ],

  form: {
    subtitle: 'Submit Form',
    title: 'Get 15-Day Free Trial',
    submitLabel: 'Get Started',
    terms: { label: 'Terms of Service', href: legalPages.terms },
    privacy: { label: 'Privacy Policy', href: legalPages.privacy },
    // first one is selected by default
    countryCodes: ['+88', '+91', '+1', '+44', '+61', '+971'],
  },

  support: {
    subtitle: 'CRM Support',
    title: 'Trust Your Sales',
    text: 'Engage with customers and grow their revenue Transform your business with the world’s favorite customer relationship',
    // same numbers as the blue stats strip (statsData.js), in the design's order
    stats: statOrder.map((label) => stats.find((item) => item.label === label)),
  },
};

// Home One version (<Join variant="photo" />): centred headline, "Let's Contact" form and a photo
// on the right instead of the "Trust Your Sales" card. Everything else is shared with `join` above.
export const joinPhoto = {
  title: 'Join 150,000+ Businesses Who Sell Smarter With CRM',
  formSubtitle: 'Let’s Contact',
  photo: { src: joinPhotoImage, alt: 'Businessman working on a laptop at home' },
};
