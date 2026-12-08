import { useState } from 'react';
import { footerColumns, legalLinks, newsletter as newsletterContent } from '../../data/footerData';
import { useToast } from '../Toast/ToastProvider';
import './Footer.css';

// newsletter:
//   'dark' – default, a band that is part of the dark footer
//   'red'  – Home Three: red band, dark button
//   'card' – Home Two: red card over the page / footer edge, with a cut-out photo on the right
function Footer({ newsletter = 'dark' }) {
  const [email, setEmail] = useState('');
  const toast = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    // TODO: send `email` to your newsletter API here (use toast.error(...) if it fails)
    toast.success('Thanks for subscribing! Please check your inbox.', { title: 'Subscribed' });
    setEmail('');
  };

  // the same form in every newsletter version
  const form = (
    <div className="footer__subscribe-wrap">
      <form className="footer__form" onSubmit={handleSubscribe}>
        <label htmlFor="footer-email" className="visually-hidden">
          Email address
        </label>
        <input
          id="footer-email"
          type="email"
          className="footer__input"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="footer__subscribe">
          Subscribe Now
        </button>
      </form>
    </div>
  );

  return (
    <footer className="footer">
      {/* Newsletter */}
      {newsletter === 'card' ? (
        <div className="footer__newsletter footer__newsletter--card">
          <div className="footer__nl-wrap">
            <div className="footer__nl-card">
              <div className="footer__nl-content">
                <h2 className="footer__newsletter-title">{newsletterContent.cardTitle}</h2>
                {form}
              </div>
              <img
                className="footer__nl-person"
                src={newsletterContent.cardImage}
                alt=""
                width="332"
                height="312"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className={`footer__newsletter${newsletter === 'red' ? ' footer__newsletter--red' : ''}`}>
          <div className="container footer__newsletter-inner">
            <h2 className="footer__newsletter-title">{newsletterContent.title}</h2>
            {form}
          </div>
        </div>
      )}

      {/* Link columns */}
      <div className="footer__widgets">
        <div className="container footer__grid">
          {footerColumns.map((column) => (
            <div className="footer__widget" key={column.title}>
              <h3 className="footer__heading">{column.title}</h3>
              <ul className="footer__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            Copyright @{new Date().getFullYear()} Jilva. All Rights Reserved by{' '}
            <a href="https://envytheme.com/" target="_blank" rel="noreferrer">
              EnvyTheme
            </a>
          </p>

          <ul className="footer__legal">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
