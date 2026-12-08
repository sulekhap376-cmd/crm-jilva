export const searchablePages = [
  {
    title: 'Home One',
    href: '/',
    summary: 'Explore Jilva CRM for managing customer relationships and growing sales.',
    keywords: 'home crm customer relationships sales business platform',
  },
  {
    title: 'Home Two',
    href: '/home-two',
    summary: 'Discover CRM products, marketing tools and business solutions.',
    keywords: 'products marketing automation crm tools business',
  },
  {
    title: 'Home Three',
    href: '/home-three',
    summary: 'Explore CRM features, plans, pricing and AI-powered sales tools.',
    keywords: 'features pricing plans monthly yearly subscription artificial intelligence ai',
  },
  {
    title: 'Contact',
    href: '/contact',
    summary: 'Get in touch with the Jilva team by phone, email or message.',
    keywords: 'contact support help phone email message',
  },
  {
    title: 'FAQ',
    href: '/faq',
    summary: 'Find answers to frequently asked questions about Jilva CRM.',
    keywords: 'faq frequently asked questions help answers free plan teams',
  },
  {
    title: 'Sign In',
    href: '/login',
    summary: 'Sign in to your Jilva account.',
    keywords: 'login log in sign in account',
  },
  {
    title: 'Sign Up',
    href: '/register',
    summary: 'Create a Jilva account.',
    keywords: 'register registration sign up signup create account',
  },
  {
    title: 'Profile',
    href: '/profile',
    summary: 'View your signed-in account details.',
    keywords: 'profile user account email',
  },
];

export const normalizeSearchText = (value) =>
  value.toLocaleLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

export const getExactSearchPage = (query) => {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return null;

  return (
    searchablePages.find((page) => {
      const slug = page.href.replace(/^\/+/, '');
      return normalizeSearchText(page.title) === normalizedQuery || normalizeSearchText(slug) === normalizedQuery;
    }) ?? null
  );
};

export const getSearchResults = (query) => {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean);
  if (terms.length === 0) return [];

  return searchablePages.filter((page) => {
    const searchableText = normalizeSearchText(`${page.title} ${page.summary} ${page.keywords}`);
    return terms.every((term) => searchableText.includes(term));
  });
};
