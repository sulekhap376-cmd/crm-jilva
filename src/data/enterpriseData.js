import smallBusiness from '../assets/images/enterprise/small-business.jpg';
import iconSmallBusiness from '../assets/images/enterprise/icon-small-business.png';
import iconLifeSciences from '../assets/images/enterprise/icon-life-sciences.png';
import iconRealEstate from '../assets/images/enterprise/icon-real-estate.png';
import iconFinancial from '../assets/images/enterprise/icon-financial.png';
import iconInsurance from '../assets/images/enterprise/icon-insurance.png';
import iconRetail from '../assets/images/enterprise/icon-retail.png';

// "We Accompany On Steps" tabs section. Each tab = one card on top + one content panel below.
export const enterpriseIntro = {
  subtitle: 'Jilva Enterprise',
  title: 'We Accompany On Steps',
  text: 'Your business is in a state of constant evolution—an evolution that your software needs to be able to accommodate effortlessly',
};

// Shared panel content – the design only showed the "Small Business" panel.
// Give a tab its own `image` / `text` / `points` to override.
const defaults = {
  image: {
    src: smallBusiness,
    alt: 'Businessman using a smartphone with call, email and contact icons above it',
  },
  text: 'Our plan dolor sit amet conseetur diisci velit sed quiLorem ipsum dolor sit ame consectetur adipisicing elit',
  points: [
    'Respect for all people',
    'Excellence in everything we do',
    'Truthfulness in our business',
    'Unquestionable integrity',
  ],
};

const tab = (id, label, icon, href) => ({ ...defaults, id, label, title: label, icon, link: { label: 'Read More', href } });

export const enterpriseTabs = [
  tab('small-business', 'Small Business', iconSmallBusiness, '/solution/small-business'),
  tab('life-sciences', 'CRM For Life Sciences', iconLifeSciences, '/solution'),
  tab('real-estate', 'Real Estate CRM', iconRealEstate, '/solution/real-estate'),
  tab('financial-services', 'CRM Financial Services', iconFinancial, '/solution/financial-services'),
  tab('insurance', 'CRM Insurance', iconInsurance, '/solution'),
  tab('retail', 'Retail Management', iconRetail, '/solution'),
];
