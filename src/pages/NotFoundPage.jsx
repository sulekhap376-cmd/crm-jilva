import errorIllustration from '../assets/images/error/404-illustration.png';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__content">
        <img
          className="not-found__illustration"
          src={errorIllustration}
          alt="People working together to form the number 404"
          width="1250"
          height="665"
        />
        <h1 id="not-found-title" className="not-found__title">
          Page Not Found
        </h1>
        <p className="not-found__text">
          The page you are looking for might have been removed, had its name changed or is temporarily unavailable.
        </p>
        <a className="not-found__home" href="/">
          Go to Home
        </a>
      </div>
    </section>
  );
}

export default NotFoundPage;
