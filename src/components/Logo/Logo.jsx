import logo from '../../assets/images/logo.png';
import logoDark from '../../assets/images/logo-dark.png';
import './Logo.css';

// logo.png for the light theme, logo-dark.png (red icon, white text) for the dark theme – switched in Logo.css.
function Logo({ className = '' }) {
  return (
    <a href="/" className={`logo ${className}`.trim()} aria-label="Jilva home">
      <img src={logo} alt="Jilva" className="logo__img logo__img--light" width="150" height="60" />
      <img src={logoDark} alt="Jilva" className="logo__img logo__img--dark" width="150" height="60" />
    </a>
  );
}

export default Logo;
