import iconCrm from '../assets/images/services/icon-crm.png';
import iconCms from '../assets/images/services/icon-cms.png';
import iconMarketing from '../assets/images/services/icon-marketing.png';

export const servicesIntro = {
  subtitle: 'CRM Management',
  title: 'Powerful Better Together',
  text: 'Jilva offers a full stack of software for marketing sales and customer service with a completely free CRM at its core. They’re powerful alone',
};

// Service cards in the slider. Add more objects to add more cards.
export const services = [
  {
    id: 'free-crm',
    icon: iconCrm,
    title: 'Free Jilva CRM',
    text: 'Everything you need to organize track, and build better relationships',
    features: ['Contact Insights', 'Deals Over Business', 'Tasks Regarding Test'],
    button: { label: 'Get Free CRM', href: '/register' },
  },
  {
    id: 'cms-hub',
    icon: iconCms,
    title: 'CMS Hub',
    text: 'Content management software that’s flexible for marketers etc.',
    features: ['Website Themes', 'SEO Recommendations', 'Drag-and-Drop Editor'],
    button: { label: 'Get Free CRM', href: '/register' },
  },
  {
    id: 'marketing-hub',
    icon: iconMarketing,
    title: 'Marketing Hub',
    text: 'Marketing software to help you grow traffic convert more visitors',
    features: ['Marketing Automation', 'Lead Generation', 'Analytics'],
    button: { label: 'Get Free CRM', href: '/register' },
  },
];

// Autoplay delay between slides (ms)
export const SERVICES_AUTOPLAY_MS = 4000;
