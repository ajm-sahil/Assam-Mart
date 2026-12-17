import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import AssamBeautySection from '../components/AssamBeautySection.jsx';

const FOCUS_PILLARS = [
  {
    icon: Leaf,
    title: 'Single-Origin Tea Estates',
    description:
      'Orthodox golden-tip black teas and brisk CTC harvests sourced from Dibrugarh and the Kaziranga belt.',
  },
  {
    icon: Sparkles,
    title: 'GI-Protected Handloom Silks',
    description:
      'Luminous golden Muga silk and breathable Ahimsa Eri silk woven by skilled artisans in Sualkuchi and Kamrup.',
  },
  {
    icon: HeartHandshake,
    title: 'Traditional Textiles & Craft',
    description:
      'Hand-loomed Phulam Gamosas, Nalbari cane and bamboo ware, and Phulam Jaapi heritage accents.',
  },
  {
    icon: Compass,
    title: 'Brahmaputra Valley Pantry',
    description:
      'Aromatic Joha short-grain rice, unfiltered Karbi Anglong forest honey, and traditional sesame Til Pitha.',
  },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Our Story</span>
          <h1>About Assam Mart</h1>
          <p className="page-banner-subtitle">
            Celebrating the timeless artistry, weaves, and harvests of Assam through
            a curated storefront built to connect regional craftsmanship with modern homes.
          </p>
        </div>
      </section>

      {/* Introduction & Cultural Heritage Split */}
      <section className="section" aria-labelledby="heritage-intro-heading">
        <div className="container about-split-grid">
          <div className="about-media-frame">
            <img
              src="/src/assets/images/product_assam_gamosa_1797506340899.jpg"
              alt="Handwoven Assamese Phulam Gamosa cloth with crimson floral motifs"
              className="about-media-image"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="about-copy-block">
            <span className="section-kicker">Cultural Roots</span>
            <h2 id="heritage-intro-heading">
              Rooted in the Traditions of the Brahmaputra Valley
            </h2>
            <p>
              Assam&apos;s craft identity lives in its handlooms, tea gardens, and bamboo
              workshops. Whether it is the ceremonial white-and-crimson Phulam Gamosa
              offered as a mark of warmth and respect, or the rare golden sheen of
              Muga silk found nowhere else on Earth, every piece carries generations
              of regional knowledge.
            </p>
            <p>
              Assam Mart brings these authentic creations together in one thoughtfully
              organized digital marketplace—prioritizing clear provenance, fair craft
              representation, and accessible storytelling.
            </p>
            <div className="about-cta-row">
              <Link to="/products" className="btn btn-primary">
                Explore Our Catalog
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-warm" aria-labelledby="vision-mission-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Purpose &amp; Direction</span>
              <h2 id="vision-mission-heading">Our Vision &amp; Mission</h2>
            </div>
          </div>

          <div className="mission-vision-grid">
            <article className="mission-card">
              <h3>Our Vision</h3>
              <p>
                To become a trusted digital home for authentic Assamese goods, where
                traditional weavers, tea growers, and rural bamboo artisans reach
                patrons everywhere without losing cultural identity or craft quality.
              </p>
            </article>

            <article className="mission-card">
              <h3>Our Mission</h3>
              <p>
                To curate heritage-first Assamese products with transparent origin
                details, honest pricing in INR, and a seamless browsing experience
                that respects both the maker&apos;s craft and the buyer&apos;s trust.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Product Focus */}
      <section className="section" aria-labelledby="product-focus-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">What We Curate</span>
              <h2 id="product-focus-heading">Our Product Focus</h2>
              <p className="section-subtitle">
                Every item featured on Assam Mart belongs to one of Assam&apos;s core
                regional craft and agricultural traditions.
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            {FOCUS_PILLARS.map((item) => {
              const IconComponent = item.icon;
              return (
                <article key={item.title} className="pillar-card">
                  <div className="pillar-icon-wrap" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="pillar-title">{item.title}</h3>
                  <p className="pillar-description">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AssamBeautySection warm />
    </div>
  );
}
