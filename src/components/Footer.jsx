import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="gamosa-divider" aria-hidden="true" />

      <div className="container footer-main">
        {/* Brand Summary */}
        <div className="footer-col footer-brand-col">
          <h2 className="footer-brand-title">ASSAM MART</h2>
          <p className="footer-tagline">Discover the Heritage of Assam</p>
          <p className="footer-description">
            Connecting discerning shoppers with authentic Assamese heritage—from
            single-origin upper Assam teas and golden Muga silk to handwoven
            Gamosas and sustainable bamboo craftsmanship.
          </p>
          <div className="footer-social-row" aria-label="Social media">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="Assam Mart on Instagram"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="Assam Mart on Facebook"
            >
              <Facebook size={18} aria-hidden="true" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              aria-label="Assam Mart on YouTube"
            >
              <Youtube size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">Home</Link>
            </li>
            <li>
              <Link to="/products" className="footer-link">Shop All Products</Link>
            </li>
            <li>
              <Link to="/categories" className="footer-link">Browse Categories</Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">Our Heritage</Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-col">
          <h3 className="footer-heading">Customer Care</h3>
          <ul className="footer-links">
            <li>
              <Link to="/cart" className="footer-link">Shopping Cart</Link>
            </li>
            <li>
              <Link to="/login" className="footer-link">Account Sign In</Link>
            </li>
            <li>
              <Link to="/register" className="footer-link">Create Account</Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">Shipping &amp; Returns</Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">Artisan Partnerships</Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-col footer-contact-col">
          <h3 className="footer-heading">Visit &amp; Reach Us</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MapPin size={16} className="footer-contact-icon" aria-hidden="true" />
              <span>GS Road, Guwahati, Assam 781005, India</span>
            </li>
            <li className="footer-contact-item">
              <Phone size={16} className="footer-contact-icon" aria-hidden="true" />
              <span>+91 8811902440</span>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} className="footer-contact-icon" aria-hidden="true" />
              <span>sahil.dev2911@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {currentYear} Assam Mart. All rights reserved.</p>
          <p>Handcrafted heritage from the Brahmaputra Valley.</p>
        </div>
      </div>
    </footer>
  );
}
