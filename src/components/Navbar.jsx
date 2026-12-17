import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, ShoppingBag, Sun, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      {showAnnouncement && (
        <div className="announcement-bar" role="region" aria-label="Store promotion">
          <div className="container announcement-inner">
            <p className="announcement-message">
              Complimentary shipping across India on orders above ₹1,499 — Authentic Assam Craftsmanship
            </p>
            <button
              type="button"
              className="announcement-close"
              aria-label="Dismiss announcement"
              onClick={() => setShowAnnouncement(false)}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="navbar-wrapper">
        <div className="container navbar">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" className="brand-link" onClick={closeMobileMenu}>
            <svg
              className="brand-mark"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="28" height="28" rx="4" fill="#8B1E2D" />
              <path
                d="M16 6L24 16L16 26L8 16L16 6Z"
                stroke="#FFF8EE"
                strokeWidth="1.75"
              />
              <path
                d="M16 10.5L20.5 16L16 21.5L11.5 16L16 10.5Z"
                fill="#D6A84F"
              />
            </svg>
            <span className="brand-wordmark">ASSAM MART</span>
          </Link>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav className="nav-links" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Utility Action Icons */}
          <div className="nav-actions">
            <button
              type="button"
              className="icon-action-btn theme-toggle-btn"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggleTheme}
            >
              {isDark ? (
                <Sun size={20} aria-hidden="true" />
              ) : (
                <Moon size={20} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="icon-action-btn"
              aria-label={searchOpen ? 'Close search bar' : 'Open search bar'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={20} aria-hidden="true" />
            </button>

            <Link
              to="/login"
              className="icon-action-btn"
              aria-label="Account login"
              onClick={closeMobileMenu}
            >
              <User size={20} aria-hidden="true" />
            </Link>

            <Link
              to="/cart"
              className="icon-action-btn"
              aria-label={`Shopping cart with ${cartCount} items`}
              onClick={closeMobileMenu}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {cartCount > 0 && (
                <span className="cart-count-badge">{cartCount}</span>
              )}
            </Link>

            <button
              type="button"
              className="icon-action-btn mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Inline Search Bar */}
      {searchOpen && (
        <div className="navbar-search-panel">
          <div className="container">
            <form className="navbar-search-form" onSubmit={handleSearchSubmit} role="search">
              <label htmlFor="navbar-search-field" className="sr-only">
                Search Assam Mart products
              </label>
              <input
                id="navbar-search-field"
                type="search"
                className="navbar-search-input"
                placeholder="Search Assam tea, Muga silk, Gamosa, bamboo crafts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <nav
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="container">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
                  }
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
