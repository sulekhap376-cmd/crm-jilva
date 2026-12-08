import newsletterPerson from '../assets/images/footer/newsletter-person.png';

const toSlug = (label) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const links = (labels) => labels.map((label) => ({ label, href: `/${toSlug(label)}` }));

// Footer link columns. Edit labels here – hrefs are generated from the label.
export const footerColumns = [
  {
    title: 'About CRM',
    links: links([
      'What is CRM?',
      'CRM Software',
      'Free CRM',
      'Email for Salespeople',
      'Email Marketing CRM',
      'Social CRM',
    ]),
  },
  {
    title: 'Solution',
    links: links([
      'Enterprise CRM',
      'SMB CRM',
      'Customer Experience Suite',
      'Services CRM',
      'Financial Services CRM',
      'Life Sciences CRM',
    ]),
  },
  {
    title: 'CRM’s',
    links: links([
      'Retail CRM',
      'Real Estate CRM',
      'Agency CRM',
      'Insurance CRM',
      'CRM for Sales Reps',
      'CRM for Sales Leaders',
    ]),
  },
  {
    title: 'Quick Links',
    links: links([
      'Pricing',
      'What is Jilva CRM?',
      'Compare Plans',
      'Get Price Quote',
      'Jilva CRM Awards',
      'Integrations',
    ]),
  },
];

export const legalLinks = [
  { label: 'Terms & Conditions', href: '/terms-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

// Newsletter at the top of the footer. `card*` is used by the Home Two version (red card + photo).
export const newsletter = {
  title: "Don't Miss Our Update",
  cardTitle: "Don't Miss Our Update Use This Subscription",
  cardImage: newsletterPerson, // decorative cut-out photo (transparent PNG)
};
