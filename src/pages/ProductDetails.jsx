import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ProductArtVisual from '../components/ProductArtVisual.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = useMemo(
    () => PRODUCTS.find((item) => item.id === id),
    [id]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset gallery, variant, quantity, and scroll position when navigating between products
  useEffect(() => {
    setActiveImageIndex(0);
    setImageFailed(false);
    setQuantity(1);
    setSelectedVariant(
      product?.variants && product.variants.length > 0 ? product.variants[0] : ''
    );
    setAddedFeedback(false);
    window.scrollTo(0, 0);
  }, [id, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category
    );
    const others = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state-card">
            <span className="section-kicker">Product Not Found</span>
            <h1>We couldn&apos;t find that item</h1>
            <p>
              The heritage product you requested may have been moved or is no longer
              in our current catalog.
            </p>
            <Link to="/products" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.image
        ? [product.image]
        : [];

  const currentImage = galleryImages[activeImageIndex] || product.image;

  const activePrice =
    selectedVariant && product.variantPrices && product.variantPrices[selectedVariant]
      ? product.variantPrices[selectedVariant]
      : product.price;

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(20, prev + 1));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant || null, activePrice);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
    }, 2000);
  };

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/products">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="pdp-breadcrumb-current" aria-current="page">
            {product.name}
          </span>
        </nav>

        {/* Main Product Split Module */}
        <section className="pdp-layout" aria-labelledby="pdp-title">
          {/* Left Column: Image Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-main-image-frame">
              {!imageFailed && currentImage ? (
                <img
                  src={currentImage}
                  alt={product.name}
                  className="pdp-main-image"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                />
              ) : product.artType ? (
                <ProductArtVisual product={product} />
              ) : (
                <div className="image-fallback" aria-hidden="true">
                  <span className="image-fallback-title">{product.name}</span>
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="pdp-thumbnails" role="list" aria-label="Product views">
                {galleryImages.map((imgSrc, index) => (
                  <button
                    key={`${product.id}-thumb-${index}`}
                    type="button"
                    className={`pdp-thumb-btn ${
                      index === activeImageIndex ? 'is-active' : ''
                    }`}
                    onClick={() => {
                      setActiveImageIndex(index);
                      setImageFailed(false);
                    }}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    aria-current={index === activeImageIndex}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.name} view ${index + 1}`}
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module & Product Info */}
          <div className="pdp-purchase-module">
            <div className="pdp-meta-line">
              <span className="pdp-category">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="pdp-origin">{product.origin}</span>
            </div>

            <h1 id="pdp-title" className="pdp-title">
              {product.name}
            </h1>

            <div className="pdp-price-block">
              <span className="pdp-price tabular-nums">
                ₹{activePrice.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && activePrice === product.price && (
                <span className="pdp-original-price tabular-nums">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountLabel && activePrice === product.price && (
                <span className="pdp-discount-label tabular-nums">{product.discountLabel}</span>
              )}
            </div>

            <p className="pdp-availability">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{product.inStock ? 'In Stock — Ready to Dispatch' : 'Currently Unavailable'}</span>
            </p>

            <p className="pdp-description">{product.description}</p>

            {/* Design / Variant Selector (when available) */}
            {product.variants && product.variants.length > 0 && (
              <div className="pdp-variant-group">
                <span className="pdp-variant-label">Variant / Option</span>
                <div className="pdp-variant-options" role="radiogroup" aria-label="Select product variant">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      role="radio"
                      aria-checked={selectedVariant === variant}
                      className={`pdp-variant-btn ${selectedVariant === variant ? 'is-active' : ''}`}
                      onClick={() => setSelectedVariant(variant)}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector + Add to Cart */}
            <div className="pdp-buy-controls">
              <div className="quantity-stepper" aria-label="Quantity selector">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span className="stepper-value tabular-nums" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={handleIncrement}
                  disabled={quantity >= 20}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className={`btn ${addedFeedback ? 'btn-gold' : 'btn-primary'} pdp-add-btn`}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {addedFeedback ? (
                  <>
                    <Check size={18} aria-hidden="true" />
                    Added {quantity} to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} aria-hidden="true" />
                    Add to Cart — ₹{(activePrice * quantity).toLocaleString('en-IN')}
                  </>
                )}
              </button>
            </div>

            {addedFeedback && (
              <div className="pdp-cart-notice" role="status">
                <span>
                  {selectedVariant
                    ? `${selectedVariant} added to your shopping bag.`
                    : 'Item added to your shopping bag.'}
                </span>
                <Link to="/cart" className="pdp-view-cart-link">
                  View Cart &rarr;
                </Link>
              </div>
            )}

            {/* Structured Product Information */}
            <div className="pdp-info-panel">
              <h2 className="pdp-info-heading">Product Information</h2>
              <dl className="pdp-specs-list">
                <div className="pdp-spec-row">
                  <dt>
                    <MapPin size={15} aria-hidden="true" />
                    Origin
                  </dt>
                  <dd>{product.origin}</dd>
                </div>
                <div className="pdp-spec-row">
                  <dt>
                    <Package size={15} aria-hidden="true" />
                    {selectedVariant ? 'Selected Option' : 'Pack / Size'}
                  </dt>
                  <dd>{selectedVariant || product.weight}</dd>
                </div>
              </dl>

              {product.details && product.details.length > 0 && (
                <ul className="pdp-highlights-list">
                  {product.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Related Products */}
      <section className="section section-warm pdp-related-section" aria-labelledby="related-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Continue Exploring</span>
              <h2 id="related-heading">Related Assamese Creations</h2>
            </div>
            <Link to="/products" className="btn btn-secondary">
              View All Products
            </Link>
          </div>

          <ProductGrid products={relatedProducts} />
        </div>
      </section>
    </div>
  );
}
