// Header navigation. Edit labels / links here – the Header renders from this list.
// The item whose href (or one of its children's) matches the current URL is highlighted.
export const navItems = [
  {
    label: 'Home',
    href: '/',
    children: [
      { label: 'Home One', href: '/' },
      { label: 'Home Two', href: '/home-two' },
      { label: 'Home Three', href: '/home-three' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Testimonials', href: '/testimonials' },
    ],
  },
  {
    label: 'Company',
    href: '/company',
    children: [
      { label: 'Overview', href: '/company' },
      { label: 'Careers', href: '/careers' },
      { label: 'Partners', href: '/partners' },
      { label: 'Press & Media', href: '/press' },
    ],
  },
  {
    label: 'Features',
    href: '/features',
    children: [
      { label: 'Contact Management', href: '/features/contact-management' },
      { label: 'Sales Pipeline', href: '/features/sales-pipeline' },
      { label: 'Email Integration', href: '/features/email-integration' },
      { label: 'Reports & Analytics', href: '/features/reports' },
    ],
  },
  {
    label: 'Software',
    href: '/software',
    children: [
      { label: 'Sales CRM', href: '/software/sales' },
      { label: 'Marketing Automation', href: '/software/marketing' },
      { label: 'Customer Service', href: '/software/service' },
      { label: 'Mobile CRM', href: '/software/mobile' },
    ],
  },
  {
    label: 'Solution',
    href: '/solution',
    children: [
      { label: 'Small Business', href: '/solution/small-business' },
      { label: 'Enterprise', href: '/solution/enterprise' },
      { label: 'Real Estate', href: '/solution/real-estate' },
      { label: 'Financial Services', href: '/solution/financial-services' },
    ],
  },
  {
    label: 'Pages',
    href: '/pages',
    children: [
      { label: 'Pricing', href: '/pricing' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Login', href: '/login' },
      { label: 'Register', href: '/register' },
      { label: '404 Error', href: '/404' },
    ],
  },
  {
    label: 'Blog',
    href: '/blog',
    children: [
      { label: 'Blog Grid', href: '/blog' },
      { label: 'Blog Right Sidebar', href: '/blog-right-sidebar' },
      { label: 'Blog Details', href: '/blog-details' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const contactPhone = {
  display: '+(704) 279-1249',
  href: 'tel:+17042791249',
};
