import { render, screen, fireEvent, within, act } from '@testing-library/react';
import App from './App';

test('renders header navigation and phone number', () => {
  render(<App />);
  expect(screen.getByRole('banner')).not.toHaveClass('header--overlay');
  const nav = screen.getByRole('navigation', { name: 'Main' });
  expect(nav).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /^home$/i })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: /call us at/i })).toHaveAttribute('href', 'tel:+17042791249');
});

test('mobile menu toggler opens the nav and expands a submenu', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main' });
  expect(nav).not.toHaveClass('is-open');

  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(nav).toHaveClass('is-open');

  const aboutToggle = screen.getByRole('button', { name: 'Expand About menu' });
  fireEvent.click(aboutToggle);
  expect(aboutToggle).toHaveAttribute('aria-expanded', 'true');
  expect(aboutToggle.closest('li')).toHaveClass('is-open');

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(nav).not.toHaveClass('is-open');
});

test('search button opens the search panel', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
  const searchbox = screen.getByRole('searchbox');
  expect(searchbox).toHaveFocus();
  expect(searchbox).toHaveAttribute('name', 'q');
  expect(searchbox.closest('form')).toHaveAttribute('action', '/search');
  expect(searchbox.closest('form')).toHaveAttribute('method', 'get');

  fireEvent.change(searchbox, { target: { value: 'home-two' } });
  expect(searchbox.closest('form')).toHaveAttribute('action', '/home-two');
  expect(searchbox).not.toHaveAttribute('name');

  fireEvent.change(searchbox, { target: { value: 'features' } });
  expect(searchbox.closest('form')).toHaveAttribute('action', '/search');
  expect(searchbox).toHaveAttribute('name', 'q');

  // clicking inside keeps it open, clicking outside closes it
  fireEvent.pointerDown(screen.getByRole('searchbox'));
  expect(screen.getByRole('searchbox')).toBeInTheDocument();
  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
});

test('renders footer columns and newsletter form', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: "Don't Miss Our Update" }).closest('.footer__newsletter')).not.toHaveClass(
    'footer__newsletter--red'
  );
  // the page has other email fields (e.g. the free-trial form) – look inside the footer only
  const footer = within(screen.getByRole('contentinfo'));
  ['About CRM', 'Solution', 'CRM’s', 'Quick Links'].forEach((title) => {
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
  });

  fireEvent.change(footer.getByPlaceholderText('Your Email'), {
    target: { value: 'test@example.com' },
  });
  fireEvent.click(footer.getByRole('button', { name: /subscribe now/i }));

  // success toast appears in the top-right notifications area
  const notifications = screen.getByRole('region', { name: 'Notifications' });
  const toast = within(notifications).getByRole('status');
  expect(toast).toHaveTextContent(/subscribed/i);
  expect(toast).toHaveTextContent(/thanks for subscribing/i);
  expect(footer.getByPlaceholderText('Your Email')).toHaveValue('');

  // close button plays the exit animation, then the toast is removed
  fireEvent.click(within(toast).getByRole('button', { name: 'Dismiss notification' }));
  expect(toast).toHaveClass('is-leaving');
  fireEvent.animationEnd(toast);
  expect(within(notifications).queryByRole('status')).not.toBeInTheDocument();
});

test('hero slider shows the first slide and moves with Next / Prev', () => {
  render(<App />);
  const slides = screen.getAllByRole('group', { hidden: true }).filter(
    (el) => el.getAttribute('aria-roledescription') === 'slide'
  );
  expect(slides).toHaveLength(2);
  expect(slides[0]).toHaveClass('is-active');
  expect(screen.getByRole('heading', { level: 1, name: 'Successful CRM Management' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
  expect(slides[1]).toHaveClass('is-active');
  expect(slides[0]).toHaveAttribute('aria-hidden', 'true');

  fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
  expect(slides[0]).toHaveClass('is-active');
});

test('hero video button opens and closes the video popup', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /how its work/i }));
  expect(screen.getByRole('dialog', { name: /how jilva crm works/i })).toBeInTheDocument();

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('brand logo strip lists each client once for screen readers', () => {
  render(<App />);
  const strip = screen.getByRole('region', { name: 'Our clients' });
  const logos = within(strip).getAllByRole('img');
  expect(logos.map((img) => img.getAttribute('alt'))).toEqual([
    'Intrego Managment',
    'Circle Empowerment',
    'Supportive Assistant',
    'Managment Business',
    'Shadow Behelful',
    'Noshow Patronize',
  ]);
  // the looping copies exist but are hidden from assistive tech
  expect(strip.querySelectorAll('li[aria-hidden="true"]').length).toBeGreaterThan(0);
});

test('theme toggle switches to dark mode', () => {
  render(<App />);
  const toggle = screen.getByRole('switch', { name: 'Dark mode' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-checked', 'true');
  expect(document.documentElement.dataset.theme).toBe('dark');
});

test('services slider shows the 3 product cards and moves with dots and autoplay', () => {
  jest.useFakeTimers();
  try {
    render(<App />);
    const section = screen.getByRole('region', { name: 'Powerful Better Together' });

    // only the real cards are exposed (loop copies are aria-hidden)
    const titles = within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['Free Jilva CRM', 'CMS Hub', 'Marketing Hub']);
    expect(within(section).getAllByRole('link', { name: /get free crm/i })).toHaveLength(3);

    const dot = (name) => within(section).getByRole('button', { name: `Show ${name}` });
    expect(dot('Free Jilva CRM')).toHaveAttribute('aria-current', 'true');

    // autoplay moves exactly one card
    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(dot('CMS Hub')).toHaveAttribute('aria-current', 'true');

    // dots jump to a card (after the slide lock is released)
    act(() => {
      jest.advanceTimersByTime(700);
    });
    fireEvent.click(dot('Free Jilva CRM'));
    expect(dot('Free Jilva CRM')).toHaveAttribute('aria-current', 'true');

    // looping past the last card wraps back to the first
    ['CMS Hub', 'Marketing Hub', 'Free Jilva CRM'].forEach((expected) => {
      act(() => {
        jest.advanceTimersByTime(4000);
      });
      expect(dot(expected)).toHaveAttribute('aria-current', 'true');
    });
  } finally {
    jest.useRealTimers();
  }
});

test('about section shows heading, mission / story and founder', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'We Are Fully Dedicated To Support' });
  expect(within(section).getByText('About Jilva')).toBeInTheDocument();
  expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
    'Our Mission',
    'Our Story',
  ]);
  expect(within(section).getByAltText(/team working together/i)).toBeInTheDocument();
  expect(within(section).getByText('Dharmesh Ward')).toBeInTheDocument();
  expect(within(section).getByText('Founder of Jilva')).toBeInTheDocument();
});

test('features section shows heading, intro and the 3 feature boxes', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'Keep Up The Sales Remote Features' });
  expect(within(section).getByText('Jilva Features')).toBeInTheDocument();
  expect(within(section).getByText(/team ipsum dolor/i)).toBeInTheDocument();
  expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
    'Conduct Sales Meetings',
    'Stay Ahead Of The Numbers',
    'Collaborate With Your Team',
  ]);
});

test('home page order: Features card, then platform tabs, then Why Choose Us', () => {
  render(<App />);
  const features = screen.getByRole('region', { name: 'Keep Up The Sales Remote Features' });
  const platform = screen.getByRole('region', { name: 'Features Selling Easier' });
  const why = screen.getByRole('region', { name: 'Why We’re Awesome CRM?' });
  expect(features.compareDocumentPosition(platform) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(platform.compareDocumentPosition(why) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test('why choose us section shows 6 photo cards with their hover text', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'Why We’re Awesome CRM?' });
  expect(within(section).getByText(/15 years of experience/i)).toBeInTheDocument();

  const titles = within(section).getAllByRole('heading', { level: 3 });
  expect(titles).toHaveLength(6);
  expect(titles[0]).toHaveTextContent('Simple Straight Forward User Interface Ect');
  expect(titles[5]).toHaveTextContent('Sell On The With Our Awarded Crm Apps');

  // every card can take keyboard focus (reveals the white panel) and carries its description
  const cards = within(section).getAllByRole('article');
  expect(cards).toHaveLength(6);
  cards.forEach((card) => {
    expect(card).toHaveAttribute('tabindex', '0');
    expect(card).toHaveTextContent(/migration dolor sit amet/i);
  });
});

test('stats strip comes after Why Choose Us and shows the 4 numbers', () => {
  render(<App />);
  const why = screen.getByRole('region', { name: 'Why We’re Awesome CRM?' });
  const strip = screen.getByRole('region', { name: 'Jilva in numbers' });
  expect(why.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  const items = within(strip).getAllByRole('listitem');
  expect(items.map((li) => li.querySelector('.stat__label').textContent)).toEqual([
    'Employee',
    'Customers',
    'User',
    'Professionals',
  ]);
  // no IntersectionObserver in the test browser, so the final numbers show straight away
  ['3,500 +', '78,700 +', '250 +', '28,000 +'].forEach((value, i) => {
    expect(within(items[i]).getAllByText(value)).toHaveLength(2); // visible + screen-reader copy
  });
});

test('enterprise section: icon cards switch the panel by click and keyboard', () => {
  render(<App />);
  const stats = screen.getByRole('region', { name: 'Jilva in numbers' });
  const section = screen.getByRole('region', { name: 'We Accompany On Steps' });
  expect(stats.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  const tabs = within(section).getAllByRole('tab');
  expect(tabs.map((t) => t.textContent)).toEqual([
    'Small Business',
    'CRM For Life Sciences',
    'Real Estate CRM',
    'CRM Financial Services',
    'CRM Insurance',
    'Retail Management',
  ]);

  const panel = within(section).getByRole('tabpanel');
  const title = () => within(panel).getByRole('heading', { level: 3 }).textContent;
  expect(title()).toBe('Small Business');
  expect(within(panel).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
    'Respect for all people',
    'Excellence in everything we do',
    'Truthfulness in our business',
    'Unquestionable integrity',
  ]);
  expect(within(panel).getByRole('link', { name: /read more about small business/i })).toHaveAttribute(
    'href',
    '/solution/small-business'
  );

  fireEvent.click(tabs[2]);
  expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
  expect(title()).toBe('Real Estate CRM');

  fireEvent.keyDown(tabs[2], { key: 'ArrowRight' });
  expect(tabs[3]).toHaveFocus();
  expect(title()).toBe('CRM Financial Services');
  fireEvent.keyDown(tabs[3], { key: 'Home' });
  expect(tabs[0]).toHaveFocus();
  fireEvent.keyDown(tabs[0], { key: 'ArrowLeft' });
  expect(tabs[5]).toHaveFocus();
  expect(title()).toBe('Retail Management');
});

test('platform tabs switch the photo and content by click and keyboard', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'Features Selling Easier' });
  const tabs = within(section).getAllByRole('tab');
  expect(tabs.map((t) => t.textContent)).toEqual([
    'Sales Force Automation',
    'Process Management',
    'Omni Channel',
    'Marketing Automation',
    'Team Collaboration',
  ]);

  const panel = within(section).getByRole('tabpanel');
  const panelTitle = () => within(panel).getByRole('heading', { level: 3 }).textContent;
  expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  expect(panelTitle()).toBe('Sales Force Automation');
  expect(within(panel).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
    'Processing Rules',
    'Sales Process Builder',
  ]);
  expect(within(panel).getByRole('img', { name: /colleagues smiling/i })).toHaveClass('is-active');

  fireEvent.click(tabs[2]);
  expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
  expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
  expect(panelTitle()).toBe('Omni Channel');
  expect(within(panel).getByRole('img', { name: /signed contract/i })).toHaveClass('is-active');
  expect(within(panel).getByRole('link', { name: /discover more about omni channel/i })).toBeInTheDocument();

  // arrow keys move focus + selection, wrapping at the ends
  fireEvent.keyDown(tabs[2], { key: 'ArrowDown' });
  expect(tabs[3]).toHaveFocus();
  expect(panelTitle()).toBe('Marketing Automation');
  fireEvent.keyDown(tabs[3], { key: 'End' });
  fireEvent.keyDown(tabs[4], { key: 'ArrowDown' });
  expect(tabs[0]).toHaveFocus();
  expect(panelTitle()).toBe('Sales Force Automation');
});

test('home one: join section (photo version) and awards after the enterprise tabs', () => {
  render(<App />);
  const enterprise = screen.getByRole('region', { name: 'We Accompany On Steps' });
  const join = screen.getByRole('region', { name: 'Join 150,000+ Businesses Who Sell Smarter With CRM' });
  const awards = screen.getByRole('region', { name: 'Critics And Highly Rated By Users' });
  expect(enterprise.compareDocumentPosition(join) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(join.compareDocumentPosition(awards) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  // join: photo instead of the stats card, "Let's Contact" form
  expect(join).toHaveClass('join--photo');
  expect(within(join).getByText('Let’s Contact')).toBeInTheDocument();
  expect(within(join).getByRole('form', { name: 'Get 15-Day Free Trial' })).toBeInTheDocument();
  expect(within(join).getByRole('img', { name: /businessman working on a laptop/i })).toBeInTheDocument();
  expect(within(join).queryByText('Trust Your Sales')).not.toBeInTheDocument();

  // awards: 4 certificates with captions
  const items = within(awards).getAllByRole('listitem');
  expect(items).toHaveLength(4);
  expect(items[0]).toHaveTextContent('Wind Line Insights Best Sales Automation Software 2026');
  expect(within(items[3]).getByRole('img', { name: /certificate: 2026 sales force automation/i })).toBeInTheDocument();
});


test('theme switcher drawer opens from the arrow tab and closes on outside click', () => {
  render(<App />);
  const handle = screen.getByRole('button', { name: 'Show theme switcher' });
  expect(handle).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(handle);
  expect(screen.getByRole('button', { name: 'Hide theme switcher' })).toHaveAttribute('aria-expanded', 'true');
  expect(handle.parentElement).toHaveClass('is-open');

  // the switch inside still works, and clicking inside keeps the drawer open
  fireEvent.pointerDown(screen.getByRole('switch', { name: 'Dark mode' }));
  expect(handle.parentElement).toHaveClass('is-open');

  fireEvent.pointerDown(document.body);
  expect(handle.parentElement).not.toHaveClass('is-open');
});

describe('contact page', () => {
  beforeEach(() => window.history.pushState({}, '', '/contact'));
  afterEach(() => window.history.pushState({}, '', '/'));

  test('renders banner, breadcrumb, contact details, map and promo cards', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Contact' })).toBeInTheDocument();

    // header highlights Contact instead of Home
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: /^home$/i })).not.toHaveAttribute('aria-current');

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(breadcrumb).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(breadcrumb).getByText('Contact')).toHaveAttribute('aria-current', 'page');

    expect(screen.getByRole('link', { name: '+1-485-456-0102' })).toHaveAttribute('href', 'tel:+14854560102');
    expect(screen.getByRole('link', { name: 'hello@jilva.com' })).toHaveAttribute('href', 'mailto:hello@jilva.com');
    ['Twitter', 'YouTube', 'Facebook', 'LinkedIn', 'Instagram', 'TikTok'].forEach((name) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('target', '_blank');
    });

    expect(screen.getByTitle(/office location/i)).toHaveAttribute('src', expect.stringContaining('output=embed'));

    expect(screen.getByRole('heading', { name: 'Don’t Miss Customization Webinar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /register now/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Get Your Sales Teams Remote-Ready' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /learn more/i })).toBeInTheDocument();
  });

  test('contact form shows errors, then sends and resets', () => {
    render(<App />);
    const send = screen.getByRole('button', { name: 'Send Message' });

    fireEvent.click(send);
    const name = screen.getByLabelText('Your Name');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveFocus();
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please accept the terms and privacy policy.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your phone number.')).toBeInTheDocument();

    fireEvent.change(name, { target: { value: 'Ana' } });
    expect(name).not.toHaveAttribute('aria-invalid'); // clears live after the first attempt
    fireEvent.change(screen.getByLabelText('Your Email'), { target: { value: 'not-an-email' } });
    fireEvent.change(screen.getByLabelText('Your Subject'), { target: { value: 'Demo' } });
    fireEvent.change(screen.getByLabelText('Your Message'), { target: { value: 'Hello there' } });
    fireEvent.click(screen.getByRole('checkbox'));

    // phone keeps digits only and needs exactly 10 of them
    const phone = screen.getByLabelText('Your Phone');
    fireEvent.change(phone, { target: { value: '98765abc' } });
    expect(phone).toHaveValue('98765');
    expect(screen.getByText('Please enter a valid 10-digit phone number.')).toBeInTheDocument();

    fireEvent.click(send);
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your Email')).toHaveFocus();

    // an 11th typed digit is ignored; a pasted number with country code keeps its last 10 digits
    fireEvent.change(phone, { target: { value: '9876543210' } });
    fireEvent.change(phone, { target: { value: '98765432101' } });
    expect(phone).toHaveValue('9876543210');
    fireEvent.change(phone, { target: { value: '+91 91234 56789' } });
    expect(phone).toHaveValue('9123456789');
    expect(phone).not.toHaveAttribute('aria-invalid');

    fireEvent.change(screen.getByLabelText('Your Email'), { target: { value: 'ana@example.com' } });
    fireEvent.click(send);

    const toast = within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status');
    expect(toast).toHaveTextContent(/message sent/i);
    expect(toast).toHaveTextContent(/thanks, ana/i);
    expect(screen.getByLabelText('Your Name')).toHaveValue('');
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });
});

describe('home two page', () => {
  beforeEach(() => window.history.pushState({}, '', '/home-two'));
  afterEach(() => window.history.pushState({}, '', '/'));

  test('shows the static hero banner and opens the video popup', () => {
    render(<App />);
    // Home stays highlighted in the menu (Home Demo Two is in its dropdown)
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: /^home$/i })).toHaveAttribute('aria-current', 'page');

    const hero = screen.getByRole('region', { name: 'Jilva CRM System Management Solution' });
    expect(within(hero).getByRole('heading', { level: 1 })).toHaveTextContent('Jilva CRM System Management Solution');
    expect(within(hero).getByText('CRM System')).toBeInTheDocument();
    expect(within(hero).getByText(/150,000 businesses in 180 countries/)).toBeInTheDocument();
    expect(within(hero).getByRole('link', { name: /try it free/i })).toHaveAttribute('href', '/register');

    // not a slider
    expect(within(hero).queryByRole('button', { name: /next slide/i })).not.toBeInTheDocument();

    fireEvent.click(within(hero).getByRole('button', { name: /how it’s work/i }));
    expect(screen.getByRole('dialog', { name: /how jilva crm works/i })).toBeInTheDocument();
  });

  test('products card lists CMS Hub, Free Jilva CRM and Marketing Hub with their features', () => {
    render(<App />);
    const hero = screen.getByRole('region', { name: 'Jilva CRM System Management Solution' });
    const section = screen.getByRole('region', { name: 'Jilva products' });
    expect(hero.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const titles = within(section).getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toEqual(['CMS Hub', 'Free Jilva CRM', 'Marketing Hub']);

    const [cms, crm, marketing] = within(section).getAllByRole('article');
    expect(within(cms).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Website Themes',
      'SEO Recommendations',
      'Drag-and-Drop Editor',
    ]);
    expect(within(crm).getByText(/organize track, and build better relationships/)).toBeInTheDocument();
    expect(within(marketing).getAllByRole('listitem')).toHaveLength(3);
    expect(within(section).getAllByRole('link', { name: /get free crm/i })).toHaveLength(3);
  });

  test('about section shows Mission / Story and the 16 years badge after the products card', () => {
    render(<App />);
    const products = screen.getByRole('region', { name: 'Jilva products' });
    const section = screen.getByRole('region', { name: 'We Are Fully Dedicated To Support' });
    expect(products.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(section).getByText('About Jilva')).toBeInTheDocument();
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Our Mission',
      'Our Story',
    ]);
    expect(within(section).getByText('16')).toBeInTheDocument();
    expect(within(section).getByText('Years Experience')).toBeInTheDocument();
    expect(within(section).getByRole('img', { name: /team member working on a laptop/i })).toBeInTheDocument();
  });

  test('footer newsletter is the red card with photo on Home Two, and still subscribes', () => {
    render(<App />);
    const title = screen.getByRole('heading', { name: "Don't Miss Our Update Use This Subscription" });
    const card = title.closest('.footer__newsletter');
    expect(card).toHaveClass('footer__newsletter--card');
    expect(card.querySelector('.footer__nl-person')).toHaveAttribute('alt', '');

    fireEvent.change(within(card).getByPlaceholderText('Your Email'), { target: { value: 'ana@example.com' } });
    fireEvent.click(within(card).getByRole('button', { name: /subscribe now/i }));
    const toast = within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status');
    expect(toast).toHaveTextContent(/subscribed/i);
  });
});

describe('home three page', () => {
  beforeEach(() => window.history.pushState({}, '', '/home-three'));
  afterEach(() => window.history.pushState({}, '', '/'));

  test('shows the static hero banner with both buttons and the video popup', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: /^home$/i })).toHaveAttribute('aria-current', 'page');

    const hero = screen.getByRole('region', { name: 'Trust Your Sales By Trusted CRM' });
    expect(within(hero).getByRole('heading', { level: 1 })).toHaveTextContent('Trust Your Sales By Trusted CRM');
    expect(within(hero).getByText('Jilva CRM')).toBeInTheDocument();
    expect(within(hero).getByRole('link', { name: /try it free/i })).toHaveAttribute('href', '/register');
    expect(within(hero).getByRole('link', { name: /learn more/i })).toHaveAttribute('href', '/about');
    expect(within(hero).queryByRole('button', { name: /next slide/i })).not.toBeInTheDocument();

    fireEvent.click(within(hero).getByRole('button', { name: /how its work/i }));
    expect(screen.getByRole('dialog', { name: /how jilva crm works/i })).toBeInTheDocument();
  });

  test('header is see-through over the hero and turns solid once the page scrolls', () => {
    render(<App />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('header--overlay', 'header--transparent');

    Object.defineProperty(window, 'scrollY', { value: 200, configurable: true, writable: true });
    fireEvent.scroll(window);
    expect(header).toHaveClass('header--overlay', 'is-scrolled');
    expect(header).not.toHaveClass('header--transparent');

    window.scrollY = 0;
    fireEvent.scroll(window);
    expect(header).toHaveClass('header--transparent');

    // the mobile menu panel always gets the solid header
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(header).not.toHaveClass('header--transparent');
  });

  test('Powerful Better Together slider autoplays one card at a time and loops', () => {
    jest.useFakeTimers();
    try {
      render(<App />);
      const hero = screen.getByRole('region', { name: 'Trust Your Sales By Trusted CRM' });
      const section = screen.getByRole('region', { name: 'Powerful Better Together' });
      expect(hero.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

      // only the real cards are exposed (loop copies are aria-hidden)
      const titles = within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
      expect(titles).toEqual(['Free Jilva CRM', 'CMS Hub', 'Marketing Hub']);
      expect(within(section).getAllByRole('link', { name: /get free crm/i })).toHaveLength(3);

      const dot = (name) => within(section).getByRole('button', { name: `Show ${name}` });
      expect(dot('Free Jilva CRM')).toHaveAttribute('aria-current', 'true');

      ['CMS Hub', 'Marketing Hub', 'Free Jilva CRM'].forEach((expected) => {
        act(() => {
          jest.advanceTimersByTime(4000);
        });
        expect(dot(expected)).toHaveAttribute('aria-current', 'true');
      });

      act(() => {
        jest.advanceTimersByTime(700);
      });
      fireEvent.click(dot('Marketing Hub'));
      expect(dot('Marketing Hub')).toHaveAttribute('aria-current', 'true');
    } finally {
      jest.useRealTimers();
    }
  });

  test('about section shows the photo collage, 16 years badge and Mission / Story after the slider', () => {
    render(<App />);
    const slider = screen.getByRole('region', { name: 'Powerful Better Together' });
    const section = screen.getByRole('region', { name: 'We Are Fully Dedicated To Support' });
    expect(slider.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(section).getByText('About Jilva')).toBeInTheDocument();
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Our Mission',
      'Our Story',
    ]);
    expect(within(section).getByText('16')).toBeInTheDocument();
    expect(within(section).getByText('Years Experience')).toBeInTheDocument();
    expect(within(section).getByRole('img', { name: /team working together on laptops/i })).toBeInTheDocument();
    expect(within(section).getByRole('img', { name: /team member working on a laptop/i })).toBeInTheDocument();
  });

  test('join section: free-trial form validates, sends and resets; stats card shows the 4 numbers', () => {
    render(<App />);
    const about = screen.getByRole('region', { name: 'We Are Fully Dedicated To Support' });
    const section = screen.getByRole('region', { name: '150,000+ Businesses Who Sell Smarter With CRM' });
    expect(about.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section).getByRole('link', { name: /sign up free/i })).toHaveAttribute('href', '/register');
    expect(within(section).getByRole('link', { name: /see all features/i })).toHaveAttribute('href', '/features');

    // stats card
    expect(within(section).getByRole('heading', { name: 'Trust Your Sales' })).toBeInTheDocument();
    ['Customers', 'Employee', 'Professionals', 'User'].forEach((label) => {
      expect(within(section).getByText(label)).toBeInTheDocument();
    });
    expect(within(section).getByText('78,700 +')).toBeInTheDocument();

    // form: errors first, focus on the first problem
    const form = within(section).getByRole('form', { name: 'Get 15-Day Free Trial' });
    const send = within(form).getByRole('button', { name: /get started/i });
    fireEvent.click(send);
    expect(within(form).getByRole('checkbox')).toHaveFocus();
    expect(within(form).getByText(/accept the terms of service/i)).toBeInTheDocument();
    expect(within(form).getByText('Please enter your first name.')).toBeInTheDocument();
    expect(within(form).getByLabelText('Phone number (optional)')).not.toHaveAttribute('aria-invalid');

    fireEvent.click(within(form).getByRole('checkbox'));
    fireEvent.change(within(form).getByLabelText('First Name'), { target: { value: 'Ana' } });
    fireEvent.change(within(form).getByLabelText('Your Email'), { target: { value: 'ana@example.com' } });
    fireEvent.change(within(form).getByLabelText('Password'), { target: { value: '123' } });
    expect(within(form).getByText(/at least 6 characters/i)).toBeInTheDocument();
    fireEvent.change(within(form).getByLabelText('Password'), { target: { value: 'secret123' } });

    // phone keeps digits only; country code defaults to the first option
    fireEvent.change(within(form).getByLabelText('Phone number (optional)'), { target: { value: '98-765 43210' } });
    expect(within(form).getByLabelText('Phone number (optional)')).toHaveValue('9876543210');
    expect(within(form).getByLabelText('Country code')).toHaveValue('+88');

    fireEvent.click(send);
    const toast = within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status');
    expect(toast).toHaveTextContent(/trial started/i);
    expect(toast).toHaveTextContent(/welcome aboard, ana/i);
    expect(within(form).getByLabelText('First Name')).toHaveValue('');
    expect(within(form).getByRole('checkbox')).not.toBeChecked();
  });

  test('Features Selling Easier: red tabs after the join section, switching tabs swaps photo + text', () => {
    render(<App />);
    const join = screen.getByRole('region', { name: '150,000+ Businesses Who Sell Smarter With CRM' });
    const section = screen.getByRole('region', { name: 'Features Selling Easier' });
    expect(join.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(section).toHaveClass('platform--red');

    const tabs = within(section).getAllByRole('tab');
    const panel = within(section).getByRole('tabpanel');
    fireEvent.click(tabs[3]);
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    expect(within(panel).getByRole('heading', { level: 3 })).toHaveTextContent('Marketing Automation');
    expect(within(panel).getByRole('img', { name: /two businessmen shaking hands/i })).toHaveClass('is-active');
  });

  test('Why Choose Us slider: after the platform tabs, autoplays one card and every card can show its text', () => {
    jest.useFakeTimers();
    try {
      render(<App />);
      const platform = screen.getByRole('region', { name: 'Features Selling Easier' });
      const section = screen.getByRole('region', { name: 'Why We’re Awesome CRM?' });
      expect(platform.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(within(section).getByText(/15 years of experience/i)).toBeInTheDocument();

      // only the real cards are exposed (loop copies are aria-hidden) and only they take focus
      const cards = within(section).getAllByRole('article');
      expect(cards).toHaveLength(6);
      cards.forEach((card) => expect(card).toHaveAttribute('tabindex', '0'));
      expect(cards[1]).toHaveTextContent('Developer Platform That Tighter Integration');
      expect(cards[1]).toHaveTextContent(/migration dolor sit amet/i);

      const dot = (name) => within(section).getByRole('button', { name: `Show ${name}` });
      expect(dot('Simple Straight Forward User Interface Ect')).toHaveAttribute('aria-current', 'true');
      act(() => {
        jest.advanceTimersByTime(4000);
      });
      expect(dot('Developer Platform That Tighter Integration')).toHaveAttribute('aria-current', 'true');
    } finally {
      jest.useRealTimers();
    }
  });

  test('Conversational AI section: heading, 3 features, Join Offer button and photo after Why Choose Us', () => {
    render(<App />);
    const why = screen.getByRole('region', { name: 'Why We’re Awesome CRM?' });
    const section = screen.getByRole('region', { name: 'Conversational AI For Smarter Selling' });
    expect(why.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(section).getByText('Personal Assistant')).toBeInTheDocument();
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Successful Interaction',
      'Leads Identification',
      'AI-Powered Sales Assistant',
    ]);
    expect(within(section).getByRole('link', { name: /join offer/i })).toHaveAttribute('href', '/register');
    expect(within(section).getByRole('img', { name: /sales assistant in a suit/i })).toBeInTheDocument();
  });

  test('pricing: 4 plans, Monthly / Yearly switch changes the prices, popular badge on Enterprise', () => {
    render(<App />);
    const assistant = screen.getByRole('region', { name: 'Conversational AI For Smarter Selling' });
    const section = screen.getByRole('region', { name: 'Building Great Customer' });
    expect(assistant.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const plans = within(section).getAllByRole('article');
    expect(plans.map((p) => within(p).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'Ultimate',
      'Professional',
      'Standard',
      'Enterprise',
    ]);
    expect(plans[0]).toHaveTextContent('$45');
    expect(plans[3]).toHaveTextContent('$98');
    expect(within(plans[3]).getByText('Most Popular')).toBeInTheDocument();
    expect(within(plans[0]).queryByText('Most Popular')).not.toBeInTheDocument();
    expect(within(plans[1]).getByText('PRO+')).toBeInTheDocument();
    expect(within(section).getAllByRole('link', { name: /start with free trial/i })).toHaveLength(4);

    const monthly = within(section).getByRole('button', { name: 'Monthly' });
    const yearly = within(section).getByRole('button', { name: 'Yearly' });
    expect(monthly).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(yearly);
    expect(yearly).toHaveAttribute('aria-pressed', 'true');
    expect(monthly).toHaveAttribute('aria-pressed', 'false');
    expect(plans[0]).toHaveTextContent('$378');
    expect(plans[0]).toHaveTextContent('Year Billed Annually');

    // every feature has an info button
    expect(within(plans[2]).getByRole('button', { name: /mass email is included in the standard plan/i })).toBeInTheDocument();
  });

  test('Keep Up The Sales (dark photo version): after pricing, highlights and 3 feature cards', () => {
    render(<App />);
    const pricing = screen.getByRole('region', { name: 'Building Great Customer' });
    const section = screen.getByRole('region', { name: 'Keep Up The Sales Remote Features' });
    expect(pricing.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(section).getByText('Jilva Features')).toBeInTheDocument();
    ['Enterprise-class applications', 'Leading CRM vendors', 'Relentless focus on re-invention'].forEach((item) => {
      expect(within(section).getByText(item)).toBeInTheDocument();
    });
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Conduct Sales Meetings',
      'Stay Ahead Of The Numbers',
      'Collaborate With Your Team',
    ]);
  });

  test('webinar / remote-ready promo cards come after the dark features section', () => {
    render(<App />);
    const features = screen.getByRole('region', { name: 'Keep Up The Sales Remote Features' });
    const section = screen.getByRole('region', { name: 'Events and resources' });
    expect(features.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(within(section).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Don’t Miss Customization Webinar',
      'Get Your Sales Teams Remote-Ready',
    ]);
    expect(within(section).getByRole('link', { name: /register now/i })).toHaveAttribute('href', '/webinar');
    expect(within(section).getByRole('link', { name: /learn more/i })).toHaveAttribute('href', '/features');
  });

  test('client logo strip (tinted) comes after the promo cards and lists each client once', () => {
    render(<App />);
    const promo = screen.getByRole('region', { name: 'Events and resources' });
    const strip = screen.getByRole('region', { name: 'Our clients' });
    expect(promo.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(strip).toHaveClass('brands--tint');
    expect(within(strip).getAllByRole('img')).toHaveLength(6);
  });

  test('footer newsletter is the red band on Home Three', () => {
    render(<App />);
    const band = screen.getByRole('heading', { name: "Don't Miss Our Update" }).closest('.footer__newsletter');
    expect(band).toHaveClass('footer__newsletter--red');
    expect(within(band).getByRole('button', { name: /subscribe now/i })).toBeInTheDocument();
  });
});

describe('FAQ page', () => {
  beforeEach(() => window.history.pushState({}, '', '/faq'));
  afterEach(() => window.history.pushState({}, '', '/'));

  test('renders banner, accordion and plain question form', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'FAQ' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Do You Have Any Questions?' })).toBeInTheDocument();

    const firstQuestion = screen.getByRole('button', { name: 'Why Jilva For My Small Business CRM?' });
    const secondQuestion = screen.getByRole('button', { name: 'What Access Do I Have On The Free Plan?' });
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(secondQuestion);
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument();
  });
});

describe('404 page', () => {
  afterEach(() => window.history.pushState({}, '', '/'));

  test.each(['/404', '/missing-page'])('renders the not found page for %s', (path) => {
    window.history.pushState({}, '', path);
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Page Not Found' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /people working together to form the number 404/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to Home' })).toHaveAttribute('href', '/');
    expect(screen.queryByRole('navigation', { name: 'Main' })).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });
});

describe('site search page', () => {
  afterEach(() => window.history.pushState({}, '', '/'));

  test('shows matching pages for the submitted query', () => {
    window.history.pushState({}, '', '/search?q=FAQ');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Results for “FAQ”' })).toBeInTheDocument();
    const results = document.querySelector('.site-search__results');
    expect(within(results).getByRole('link', { name: /FAQ.*\/faq/i })).toHaveAttribute('href', '/faq');
    expect(screen.queryByRole('navigation', { name: 'Breadcrumb' })).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  test('matches a hyphenated page slug and links to Home Three', () => {
    window.history.pushState({}, '', '/search?q=home-three');
    render(<App />);

    const results = document.querySelector('.site-search__results');
    expect(within(results).getByRole('link', { name: /Home Three.*\/home-three/i })).toHaveAttribute(
      'href',
      '/home-three'
    );
  });

  test('shows a no-results message for unmatched terms', () => {
    window.history.pushState({}, '', '/search?q=unlisted-content');
    render(<App />);

    expect(screen.getByRole('status')).toHaveTextContent(/no pages found/i);
  });
});

describe('sign in page', () => {
  beforeEach(() => {
    localStorage.removeItem('jilva-user-email');
    window.history.pushState({}, '', '/login');
  });
  afterEach(() => {
    localStorage.removeItem('jilva-user-email');
    window.history.pushState({}, '', '/');
  });

  test('banner, sign-in form validation, success message and link to sign up', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sign In' })).toBeInTheDocument();
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(breadcrumb).getByText('Sign In')).toHaveAttribute('aria-current', 'page');

    const form = screen.getByRole('form', { name: 'Welcome Back!' });
    expect(within(form).getByRole('link', { name: 'Signup!' })).toHaveAttribute('href', '/register');
    expect(within(form).getByRole('link', { name: 'Forgot Password?' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Open profile' })).not.toBeInTheDocument();

    const send = within(form).getByRole('button', { name: 'Sign In Now' });
    fireEvent.click(send);
    expect(within(form).getByLabelText('Email')).toHaveFocus();
    expect(within(form).getByText('Please enter your email address.')).toBeInTheDocument();
    expect(within(form).getByText('Please enter your password.')).toBeInTheDocument();

    fireEvent.change(within(form).getByLabelText('Email'), { target: { value: 'ana@example.com' } });
    fireEvent.change(within(form).getByLabelText('Password'), { target: { value: 'x' } });
    fireEvent.click(send);
    const toast = within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status');
    expect(toast).toHaveTextContent(/signed in/i);
    expect(within(form).getByLabelText('Email')).toHaveValue('');
    expect(localStorage.getItem('jilva-user-email')).toBe('ana@example.com');
    expect(screen.getByRole('link', { name: 'Open profile' })).toHaveAttribute('href', '/profile');

    // webinar / remote-ready cards at the bottom, like the design
    expect(screen.getByRole('region', { name: 'Events and resources' })).toBeInTheDocument();
  });
});

describe('profile page', () => {
  beforeEach(() => {
    localStorage.setItem('jilva-user-email', 'ana@example.com');
    window.history.pushState({}, '', '/profile');
  });
  afterEach(() => {
    localStorage.removeItem('jilva-user-email');
    window.history.pushState({}, '', '/');
  });

  test('shows signed-in account details and signs out', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Profile' })).toBeInTheDocument();
    expect(screen.getByText('ana@example.com')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open profile' })).toHaveAttribute('href', '/profile');

    fireEvent.click(screen.getByRole('button', { name: 'Sign Out' }));
    expect(localStorage.getItem('jilva-user-email')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Sign in to view your profile' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Open profile' })).not.toBeInTheDocument();
  });
});

describe('sign up page', () => {
  beforeEach(() => window.history.pushState({}, '', '/register'));
  afterEach(() => window.history.pushState({}, '', '/'));

  test('banner, sign-up form validation, success message and link to sign in', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sign Up' })).toBeInTheDocument();

    const form = screen.getByRole('form', { name: 'Create Your Account' });
    expect(within(form).getByRole('link', { name: 'Signin!' })).toHaveAttribute('href', '/login');

    const send = within(form).getByRole('button', { name: 'Sign Up Now' });
    fireEvent.click(send);
    expect(within(form).getByLabelText('Username')).toHaveFocus();

    fireEvent.change(within(form).getByLabelText('Username'), { target: { value: 'ana' } });
    fireEvent.change(within(form).getByLabelText('Email'), { target: { value: 'ana@example.com' } });
    fireEvent.change(within(form).getByLabelText('Password'), { target: { value: '123' } });
    expect(within(form).getByText('Password must be at least 6 characters.')).toBeInTheDocument();
    fireEvent.change(within(form).getByLabelText('Password'), { target: { value: 'secret123' } });

    fireEvent.click(send);
    const toast = within(screen.getByRole('region', { name: 'Notifications' })).getByRole('status');
    expect(toast).toHaveTextContent(/account created/i);
    expect(toast).toHaveTextContent(/welcome to jilva, ana/i);
  });
});
