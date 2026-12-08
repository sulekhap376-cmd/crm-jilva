import { getSearchResults } from '../data/searchData';
import './SearchPage.css';

function SearchPage() {
  const query = new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
  const results = getSearchResults(query);

  return (
    <section className="site-search" aria-labelledby="site-search-title">
      <title>Search Results - Jilva CRM Software</title>
      <div className="container">
        <h1 id="site-search-title" className="site-search__title">
          {query ? `Results for “${query}”` : 'Search Jilva'}
        </h1>
        {results.length > 0 ? (
          <ul className="site-search__results">
            {results.map((result) => (
              <li className="site-search__result" key={result.href}>
                <a href={result.href}>
                  <span>{result.title}</span>
                  <span className="site-search__url">{result.href}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="site-search__empty" role="status">
            {query
              ? `No pages found for “${query}”. Try a different search term.`
              : 'Enter a search term to find pages on our site.'}
          </p>
        )}
      </div>
    </section>
  );
}

export default SearchPage;
