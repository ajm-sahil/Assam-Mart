import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="notfound-section" aria-labelledby="notfound-heading">
      <div className="container">
        <div className="notfound-card">
          <span className="section-kicker">404 · Page Not Found</span>
          <h1 id="notfound-heading">This page could not be found</h1>
          <p>
            The Assam Mart page you are looking for may have been moved or does not
            exist. Return to the storefront or browse our curated Assamese collections.
          </p>
          <div className="notfound-actions">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Return Home
            </Link>
            <Link to="/products" className="btn btn-secondary">
              <ShoppingBag size={16} aria-hidden="true" />
              Browse Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
