import bannerImage from '../assets/images/contact/page-banner.jpg';
import webinarImage from '../assets/images/contact/webinar.png';
import remoteSalesImage from '../assets/images/contact/remote-sales.png';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  TwitterIcon,
  YoutubeIcon,
} from '../components/Icons';

// Contact page content. Edit text / links here – the components render from these objects.

export const contactBanner = {
  title: 'Contact',
  image: bannerImage,
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Contact' }],
};

export const contactInfo = {
  heading: 'Contact With Us By Your Phone Number Or Email Address',
  phone: { display: '+1-485-456-0102', href: 'tel:+14854560102' },
  email: { display: 'hello@jilva.com', href: 'mailto:hello@jilva.com' },
};

export const socialLinks = [
  { label: 'Twitter', href: 'https://twitter.com/', Icon: TwitterIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/', Icon: YoutubeIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedinIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/', Icon: TiktokIcon },
];

// Links used in the "I agree to the terms and privacy policy" checkbox label
export const legalPages = {
  terms: '/terms-conditions',
  privacy: '/privacy-policy',
};

// Google Maps embed – change `query` to your office address (or a "lat,lng" pair)
export const contactMap = {
  title: 'Jilva office location on Google Maps',
  query: 'Riverside, CA, USA',
  zoom: 13,
};

export const promoCards = [
  {
    id: 'webinar',
    title: 'Don’t Miss Customization Webinar',
    text: 'Lorem ipsum dolor sit ametconsecteturing sed do eiusmod tempor inaquae',
    image: webinarImage,
    button: { label: 'Register Now', href: '/webinar' },
    variant: 'primary',
  },
  {
    id: 'remote-ready',
    title: 'Get Your Sales Teams Remote-Ready',
    text: 'Lorem ipsum dolor sit ametconsecteturing sed do eiusmod tempor inaquae',
    image: remoteSalesImage,
    button: { label: 'Learn More', href: '/features' },
    variant: 'accent',
  },
];
