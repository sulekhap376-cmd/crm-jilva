import hero1 from '../assets/images/hero/hero-1.jpg';
import hero2 from '../assets/images/hero/hero-2.jpg';

// Home hero slides. Add / remove objects to add / remove slides.
export const heroSlides = [
  {
    id: 'crm-management',
    image: hero1,
    subtitle: 'Jilva CRM System',
    title: 'Successful CRM Management',
    text: 'Jilva CRM empowers a global network of over 150,000 businesses in 180 countries to engage with customers and grow their revenue',
    primaryBtn: { label: 'Try Jilva Free', href: '/register' },
  },
  {
    id: 'sales-growth',
    image: hero2,
    subtitle: 'Jilva CRM System',
    title: 'Grow Your Sales Faster',
    text: 'Track every lead, automate follow-ups and close more deals with one easy CRM that keeps your whole team on the same page',
    primaryBtn: { label: 'Try Jilva Free', href: '/register' },
  },
];

// "How Its Work" video. Paste a YouTube *embed* link, e.g. https://www.youtube.com/embed/VIDEO_ID
export const heroVideoUrl = '';

// Time each slide stays on screen (ms)
export const HERO_AUTOPLAY_MS = 6000;
