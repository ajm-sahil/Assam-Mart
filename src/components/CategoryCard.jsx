import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, productCount }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.slug)}`}
      className="category-card"
    >
      <div className="category-card-media">
        {!imgError && category.image ? (
          <img
            src={category.image}
            alt={`${category.name} from ${category.origin}`}
            className="category-card-image"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="image-fallback" aria-hidden="true">
            <span className="image-fallback-title">{category.name}</span>
          </div>
        )}
      </div>

      <div className="category-card-body">
        <div className="category-meta-line">
          <span className="category-origin">{category.origin}</span>
          {typeof productCount === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="category-count tabular-nums">
                {productCount} {productCount === 1 ? 'item' : 'items'}
              </span>
            </>
          )}
        </div>

        <div className="category-title-row">
          <h3 className="category-title">{category.name}</h3>
          <ArrowUpRight size={18} className="category-arrow" aria-hidden="true" />
        </div>
        <p className="category-description">{category.description}</p>
      </div>
    </Link>
  );
}
