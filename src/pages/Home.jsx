import { Link } from 'react-router-dom';
import { Award, Compass, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import AssamBeautySection from '../components/AssamBeautySection.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';

const HERITAGE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Authentic Assamese Provenance',
    description:
      'Every tea lot, handloom weave, and bamboo piece is curated directly from regional gardens and artisan clusters across Assam.',
  },
  {
    icon: Compass,
    title: 'Living Cultural Heritage',
    description:
      'From Phulam Gamosa motifs to golden Muga silk, our catalog honours centuries-old Brahmaputra Valley craft traditions.',
  },
  {
    icon: Award,
    title: 'Quality-Focused Selection',
    description:
      'Small-batch harvests, pure unblended yarns, and seasoned bamboo ensure lasting craftsmanship without mass-produced shortcuts.',
  },
  {
    icon: Sparkles,
    title: 'Thoughtful Shopping Experience',
    description:
      'Transparent INR pricing, detailed origin notes, and responsive browsing across desktop, tablet, and mobile devices.',
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    quote:
      'The Upper Assam Second Flush Orthodox Tea brews with a rich golden liquor and warm malty finish that reminds me of misty mornings in Dibrugarh.',
    author: 'Ananya Baruah',
    location: 'Guwahati, Assam',
  },
  {
    id: 'sample-2',
    quote:
      'We gifted the Handwoven Phulam Gamosa and Nalbari bamboo basket set for Bihu. The loom finish and weave density were genuinely heirloom quality.',
    author: 'Rohan Kakati',
    location: 'Bengaluru, Karnataka',
  },
  {
    id: 'sample-3',
    quote:
      'Finding real Sualkuchi Muga and Eri silk online with clear provenance notes made choosing a festive stole effortless.',
    author: 'Meera Goswami',
    location: 'New Delhi',
  },
];

export default function Home() {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Categories */}
      <section className="section" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Regional Collections</span>
              <h2 id="categories-heading">Explore Assam by Craft &amp; Origin</h2>
              <p className="section-subtitle">
                Eight signature Assamese categories spanning garden-fresh teas,
                handloom silks, bamboo artistry, pantry delicacies, and traditional jewellery.
              </p>
            </div>
            <Link to="/categories" className="btn btn-secondary">
              All Categories
            </Link>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="section section-warm" aria-labelledby="featured-products-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Curated Selection</span>
              <h2 id="featured-products-heading">Featured Heritage Goods</h2>
              <p className="section-subtitle">
                Signature weaves, estate teas, and artisan homewares ready for your basket.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary">
              Shop All Products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* 4. Why Choose Assam Mart */}
      <section className="section" aria-labelledby="why-choose-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Our Promise</span>
              <h2 id="why-choose-heading">Why Choose Assam Mart?</h2>
              <p className="section-subtitle">
                Built to celebrate Assamese weavers, tea estates, and rural craftspeople
                with clarity and respect.
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            {HERITAGE_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-icon-wrap" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-description">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Special Showcase: Natural Beauty of Assam */}
      <AssamBeautySection warm />

      {/* 6. Promotional Heritage Banner */}
      <section className="promo-section" aria-labelledby="promo-heading">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <span className="promo-kicker">Sualkuchi &amp; Upper Assam Showcase</span>
              <h2 id="promo-heading" className="promo-title">
                Handloom Silks &amp; Traditional Gamosas, Woven for Generations
              </h2>
              <p className="promo-description">
                Celebrate Rongali and Magh Bihu, weddings, or everyday rituals with
                authentic golden Muga silk, breathable Eri shawls, and crisp Phulam Gamosas.
              </p>
              <div className="promo-actions">
                <Link
                  to="/products?category=Muga%20Silk"
                  className="btn btn-gold"
                >
                  Explore Muga Silk
                </Link>
                <Link
                  to="/products?category=Traditional%20Textiles"
                  className="btn promo-btn-outline"
                >
                  Shop Gamosas
                </Link>
              </div>
            </div>

            <div className="promo-visual">
              <img
                src="/src/assets/images/product_muga_mekhela_chador_1797508405797.jpg"
                alt="Heirloom golden Muga silk Mekhela Chador woven with crimson and gold Kingkhap brocade"
                className="promo-image"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Illustrative Sample Customer Testimonials */}
      <section className="section section-warm" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Illustrative Sample Reviews</span>
              <h2 id="testimonials-heading">Voices from Our Community</h2>
              <p className="section-subtitle">
                Illustrative sample testimonials demonstrating patron feedback for this storefront prototype.
              </p>
            </div>
          </div>

          <div className="testimonials-grid">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="testimonial-card">
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <footer className="testimonial-footer">
                  <strong className="testimonial-author">{item.author}</strong>
                  <span className="testimonial-location">
                    {item.location} · Sample Review
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter */}
      <Newsletter />
    </div>
  );
}
