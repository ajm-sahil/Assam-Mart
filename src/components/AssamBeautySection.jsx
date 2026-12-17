import { MapPin } from 'lucide-react';
import { ASSAM_BEAUTY_SPOTS } from '../data/assamBeauty.js';

export default function AssamBeautySection({ warm = true }) {
  return (
    <section
      className={`section ${warm ? 'section-warm' : ''}`}
      aria-labelledby="assam-beauty-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Spirit of Assam</span>
            <h2 id="assam-beauty-heading">
              Natural Beauty of Assam: Hills, Lakes, Temples &amp; Parks
            </h2>
            <p className="section-subtitle">
              From misty hills and mirror-like lakes to sacred Ahom temples, emerald
              wildlife sanctuaries, and golden Brahmaputra riverbanks—discover the
              landscapes that inspire every Assam Mart creation.
            </p>
          </div>
        </div>

        <div className="beauty-grid">
          {ASSAM_BEAUTY_SPOTS.map((spot) => (
            <article key={spot.id} className="beauty-card">
              <div className="beauty-card-media">
                <img
                  src={spot.image}
                  alt={spot.alt}
                  className="beauty-card-image"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="beauty-card-body">
                <span className="beauty-card-kicker">{spot.categoryLabel}</span>
                <h3 className="beauty-card-title">{spot.title}</h3>
                <p className="beauty-card-summary">{spot.summary}</p>
                <p className="beauty-card-location">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{spot.location}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
