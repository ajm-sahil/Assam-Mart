import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import ProductArtVisual from './ProductArtVisual.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-media">
        {!imgError && product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-card-image"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : product.artType ? (
          <ProductArtVisual product={product} />
        ) : (
          <div className="image-fallback" aria-hidden="true">
            <span className="image-fallback-title">{product.name}</span>
          </div>
        )}
      </Link>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-category-label">{product.category}</span>
          {product.discountLabel && (
            <span className="product-discount-text tabular-nums">{product.discountLabel}</span>
          )}
        </div>

        <h3 className="product-card-title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="product-card-excerpt">{product.shortDescription}</p>

        <div className="product-card-bottom">
          <div className="product-price-row">
            <span className="product-price tabular-nums">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="product-original-price tabular-nums">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div className="product-card-actions">
            <button
              type="button"
              className={`btn ${justAdded ? 'btn-gold' : 'btn-primary'} product-add-btn`}
              onClick={handleAddToCart}
            >
              {justAdded ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag size={16} aria-hidden="true" />
                  Add to Cart
                </>
              )}
            </button>

            <Link
              to={`/products/${product.id}`}
              className="btn btn-secondary product-details-btn"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
