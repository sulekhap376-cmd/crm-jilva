import { ArrowRightIcon } from '../Icons';
import './PageBanner.css';

// Inner-page hero: dark photo, page title and a breadcrumb pill on the bottom edge.
// breadcrumb = [{ label, href }, ..., { label }] – the last item is the current page.
function PageBanner({ title, image, breadcrumb = [] }) {
  return (
    <section
      className="page-banner"
      style={{ '--page-banner-image': `url(${image})` }}
      aria-labelledby="page-banner-title"
    >
      <div className="container page-banner__inner">
        <h1 id="page-banner-title" className="page-banner__title">
          {title}
        </h1>
      </div>

      {breadcrumb.length > 0 && (
        <div className="container page-banner__crumbs">
          <nav className="page-banner__breadcrumb" aria-label="Breadcrumb">
            <ol>
              {breadcrumb.map((crumb, i) => {
                const isLast = i === breadcrumb.length - 1;
                return (
                  <li key={crumb.label}>
                    {isLast || !crumb.href ? (
                      <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                    ) : (
                      <a href={crumb.href}>{crumb.label}</a>
                    )}
                    {!isLast && <ArrowRightIcon className="page-banner__sep" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      )}
    </section>
  );
}

export default PageBanner;
