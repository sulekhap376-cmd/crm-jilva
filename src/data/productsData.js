import cmsHub from '../assets/images/products/cms-hub.png';
import freeCrm from '../assets/images/products/free-crm.png';
import marketingHub from '../assets/images/products/marketing-hub.png';
import { services } from './servicesData';

// Home Two products card. Text, features and buttons come from servicesData.js (same 3 products
// as the Home One slider), so they stay in sync – this file only adds the illustrations and order.
const illustrations = {
  'cms-hub': cmsHub,
  'free-crm': freeCrm,
  'marketing-hub': marketingHub,
};

// Left → right. The middle one shows its illustration under the text.
const order = ['cms-hub', 'free-crm', 'marketing-hub'];

export const products = order.map((id) => ({
  ...services.find((service) => service.id === id),
  illustration: illustrations[id],
}));
