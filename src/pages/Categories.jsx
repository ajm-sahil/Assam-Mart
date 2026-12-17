import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryCard from '../components/CategoryCard.jsx';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';

export default function Categories() {
  const countsByCategory = useMemo(() => {
    return PRODUCTS.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});
  }, []);

  return (
    <div className="categories-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Heritage Collections</span>
          <h1>Assam Mart Categories</h1>
          <p className="page-banner-subtitle">
            Browse our seven regional collections spanning Upper Assam tea gardens,
            Sualkuchi handloom silks, traditional cotton Gamosas, bamboo utility craft,
            and Brahmaputra Valley pantry specialties.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="all-categories-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 id="all-categories-heading">All {CATEGORIES.length} Heritage Collections</h2>
              <p className="section-subtitle">
                Select any collection to filter our catalog by craft and region.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary">
              Browse Full Catalog
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="categories-directory-grid">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                productCount={countsByCategory[category.slug] || 0}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
