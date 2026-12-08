// "Building Great Customer" pricing table. Edit plans, prices and features here.
export const pricingIntro = {
  subtitle: 'Jilva Pricing',
  title: 'Building Great Customer',
  perks: ['Cancel or switch plans anytime', 'Flexible free trial'],
  saveNote: 'Save 30%',
};

// Billing switch. `caption` sits under the price.
export const billingOptions = [
  { id: 'monthly', label: 'Monthly', caption: 'Month Billed Annually' },
  { id: 'yearly', label: 'Yearly', caption: 'Year Billed Annually' },
];

// Yearly = 12 months with 30% off (the "Save 30%" note) – change freely.
export const plans = [
  {
    id: 'ultimate',
    name: 'Ultimate',
    price: { monthly: 45, yearly: 378 },
    includes: 'ULT+',
    features: ['Advanced BI - bundled with Jilva Analytics', 'Mend Feature Limits', '30-day Trial', 'Multi-user Portals'],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: { monthly: 67, yearly: 563 },
    includes: 'PRO+',
    features: ['Inventory Management', 'Web-to-Case Forms', 'Validation Rules', 'Sales Signals', 'Blueprint'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: { monthly: 80, yearly: 672 },
    includes: 'STA+',
    features: ['Custom Dashboards', 'Mass Email', 'Scoring Rules', 'Workflows', 'Web Forms'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: { monthly: 98, yearly: 823 },
    includes: 'ENT+',
    popular: true, // shows the "Most Popular" badge
    features: ['High Customization', 'Mobile SDK & MDM', 'Multi-user Portals', 'Canvas', 'SalesInbox'],
  },
];

export const planButton = { label: 'Start with free trial', href: '/register' };
