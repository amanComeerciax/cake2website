import React from 'react';
import { Sparkles, Heart, Award, Clock } from 'lucide-react';

export default function WhyChoose() {
  return (
    <section className="section why-choose-section">
      <div className="sec-head" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="kicker">Our Heritage & Passion</span>
        <h2>
          Why Choose <span className="accent">Cake House Motera</span>
        </h2>
        <p style={{ maxWidth: '640px', margin: '12px auto 0' }}>
          What began in a passionate home kitchen in Motera has grown into Ahmedabad's trusted artisan bakery —
          crafted with pure ingredients, authentic recipes, and heartfelt dedication.
        </p>
      </div>

      <div className="story-editorial-grid">
        {/* LEFT: Atmospheric Bakery Image with Floating Feature Badge */}
        <div className="story-image-card">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1100&q=80"
            alt="Artisanal baking process at Cake House Motera"
          />
          <div className="story-image-badge">
            <Sparkles className="badge-icon" />
            <div>
              <strong>100% Handcrafted</strong>
              <span>Baked fresh daily in Motera</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Story Details & Editorial Quote */}
        <div className="story-content-card">
          <div className="story-pill-row">
            <span className="story-pill">
              <Heart className="pill-icon" /> Pure Dairy Cream
            </span>
            <span className="story-pill">
              <Award className="pill-icon" /> 4.9★ Google Rated
            </span>
            <span className="story-pill">
              <Clock className="pill-icon" /> Midnight Express
            </span>
          </div>

          <h3 className="story-title">
            Baking happiness for every milestone, one bespoke cake at a time.
          </h3>

          <p className="story-desc">
            We reject mass-produced sponge and synthetic flavouring. Every creation at Cake House Motera starts from
            scratch with freshly milled flour, farm-fresh eggs, pure dairy cream, and genuine Belgian chocolate.
            Whether you need an elaborate multi-tiered wedding centerpiece or an intimate birthday surprise, we pour
            our heart into every swirl of buttercream.
          </p>

          <div className="luxury-quote-card">
            <div className="quote-mark-icon">“</div>
            <p className="quote-text">
              "The cakes are always warm, soft, perfectly sweetened, and every custom design matches our exact
              vision. Even our late-night birthday orders arrive punctually with glowing smiles."
            </p>
            <div className="quote-author-row">
              <div className="author-avatar">P</div>
              <div>
                <div className="author-name">Pratiksha</div>
                <div className="author-role">Founder & Master Baker · Cake House Motera</div>
              </div>
              <div className="stars-inline" style={{ marginLeft: 'auto' }}>★★★★★</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
