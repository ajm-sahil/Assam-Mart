import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-media-layer">
        <img
          src="/src/assets/images/hero_assam_tea_heritage_1797506342540.jpg"
          alt="Sunlit terraced Assam tea gardens with a traditional handwoven bamboo plucking basket in Upper Assam"
          className="hero-image"
          referrerPolicy="no-referrer"
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-content-container">
        <div className="hero-content">
          <p className="hero-eyebrow">Assamese Heritage &amp; Artisanal Goods</p>
          <h1 id="hero-heading" className="hero-title">
            Discover the Heritage of Assam
          </h1>
          <p className="hero-description">
            Explore single-origin Upper Assam teas, luminous Muga and Eri silks
            from Sualkuchi, handwoven Phulam Gamosas, and timeless bamboo craft
            sourced directly from regional weavers and tea gardens.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="btn btn-gold">
              Shop Now
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/categories" className="btn hero-btn-outline">
              Explore Collections
            </Link>
          </div>

          <p className="hero-provenance-line">
            <span>Upper Assam Tea Estates</span>
            <span aria-hidden="true">·</span>
            <span>Sualkuchi Handlooms</span>
            <span aria-hidden="true">·</span>
            <span>GI-Recognized Regional Crafts</span>
          </p>
        </div>
      </div>
    </section>
  );
}
