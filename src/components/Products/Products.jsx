import { ArrowRightIcon } from '../Icons';
import { products } from '../../data/productsData';
import './Products.css';

// Home Two: white card with the 3 products side by side (dashed dividers).
// overlapHero: card slides up over the bottom of the hero above it (pair with <HeroTwo cardBelow />).
function Products({ overlapHero = false }) {
  return (
    <section
      className={`products${overlapHero ? ' products--over-hero' : ''}`}
      aria-label="Jilva products"
    >
      <div className="container">
        <div className="products__card">
          {products.map((product, i) => (
            <article
              key={product.id}
              className={`product${i === 1 ? ' product--reverse' : ''}`}
            >
              <div className="product__media">
                <img src={product.illustration} alt="" width="300" height="270" loading="lazy" />
              </div>

              <div className="product__body">
                <h2 className="product__title">{product.title}</h2>
                <p className="product__text">{product.text}</p>

                <ul className="product__features">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <a href={product.button.href} className="product__btn">
                  {product.button.label}
                  <span className="visually-hidden"> – {product.title}</span>
                  <ArrowRightIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
