import iconCrmRed from '../assets/images/services/icon-crm-red.png';
import iconCmsRed from '../assets/images/services/icon-cms-red.png';
import iconMarketingRed from '../assets/images/services/icon-marketing-red.png';
import { services } from './servicesData';

// Home Three "Powerful Better Together" slider. Heading, card text, features, buttons and the
// autoplay delay come from servicesData.js (same as Home One) – only the red icons differ.
const redIcons = {
  'free-crm': iconCrmRed,
  'cms-hub': iconCmsRed,
  'marketing-hub': iconMarketingRed,
};

export const servicesThree = services.map((service) => ({ ...service, icon: redIcons[service.id] }));
