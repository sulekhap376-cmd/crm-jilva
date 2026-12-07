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
  expect(screen.getByRole('searchbox')).toHaveFocus();

  // clicking inside keeps it open, clicking outside closes it
  fireEvent.pointerDown(screen.getByRole('searchbox'));
  expect(screen.getByRole('searchbox')).toBeInTheDocument();
  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
});

test('renders footer columns and newsletter form', () => {
  render(<App />);
  ['About CRM', 'Solution', 'CRM’s', 'Quick Links'].forEach((title) => {
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
  });

  fireEvent.change(screen.getByPlaceholderText('Your Email'), {
    target: { value: 'test@example.com' },
  });
  fireEvent.click(screen.getByRole('button', { name: /subscribe now/i }));

  // success toast appears in the top-right notifications area
  const notifications = screen.getByRole('region', { name: 'Notifications' });
  const toast = within(notifications).getByRole('status');
  expect(toast).toHaveTextContent(/subscribed/i);
  expect(toast).toHaveTextContent(/thanks for subscribing/i);
  expect(screen.getByPlaceholderText('Your Email')).toHaveValue('');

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
});
