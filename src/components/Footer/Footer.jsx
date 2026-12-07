import { useState } from 'react';
import { footerColumns, legalLinks } from '../../data/footerData';
import { useToast } from '../Toast/ToastProvider';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const toast = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    // TODO: send `email` to your newsletter API here (use toast.error(...) if it fails)
    toast.success('Thanks for subscribing! Please check your inbox.', { title: 'Subscribed' });
    setEmail('');
  };

  return (
    <footer className="footer">
      {/* Newsletter */}
      <div className="footer__newsletter">
        <div className="container footer__newsletter-inner">
          <h2 className="footer__newsletter-title">Don't Miss Our Update</h2>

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
        </div>
      </div>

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
