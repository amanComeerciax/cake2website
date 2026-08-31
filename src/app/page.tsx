import React from 'react';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import Ingredients from '@/components/Ingredients';
import Promos from '@/components/Promos';
import WhyChoose from '@/components/WhyChoose';
import { Clock, MapPin, Phone, Navigation, MessageCircle, Star, ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = [
    {
      title: 'Chocolate Truffle Cake',
      price: '₹650',
      tag: 'Bestseller',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
    },
    {
      title: 'Customised Birthday Cake',
      price: '₹800',
      tag: 'Customised',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80',
    },
    {
      title: 'Wedding Cake (Tiered)',
      price: '₹2,200',
      tag: 'Wedding Tier',
      image: '/images/wedding_cake.png',
    },
    {
      title: 'Assorted Cupcakes (Box of 6)',
      price: '₹300',
      tag: 'Fresh Box',
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80',
    },
    {
      title: 'Butter Croissant',
      price: '₹90',
      tag: 'Morning Fresh',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
    },
    {
      title: 'Midnight Delivery Cake',
      price: '₹700',
      tag: 'Midnight Special',
      image: 'https://images.unsplash.com/photo-1583743089695-4b816a340f82?w=600&q=80',
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-left">
          <span className="eyebrow">
            <span className="dot"></span> Women-owned Bakery · Motera, Ahmedabad
          </span>
          <h1>
            Baked <em>Fresh</em>, Made<br />
            with Love, by Pratiksha
          </h1>
          <p>
            Soft, moist layers and bespoke cake designs — from lavish birthday celebrations to midnight surprise
            deliveries, crafted right here in Motera.
          </p>
          <div className="btnrow">
            <Link className="btn-primary" href="/menu">
              Explore Menu & Order
            </Link>
            <Link className="btn-ghost" href="/visit">
              Get Directions
            </Link>
          </div>
          <div className="rating-pill">
            <span className="stars-inline">★★★★★</span>
            <span>
              <b>4.9</b> out of 5 · 222 Google reviews
            </span>
          </div>
        </div>
        <HeroSlider />
      </section>

      {/* CATEGORIES SECTION */}
      <section className="section" id="menu">
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="kicker">Explore Bakery</span>
          <h2>
            Artisan <span className="accent">Categories</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
            From everyday afternoon tea pastries to handcrafted celebration cakes — discover our fresh offerings.
          </p>
        </div>
        <div className="cat-grid">
          <Link href="/menu" className="cat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400&q=80" alt="Cupcakes" />
            <h3>Gourmet Cupcakes</h3>
          </Link>
          <Link href="/menu" className="cat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80" alt="Pastries" />
            <h3>French Pastries</h3>
          </Link>
          <Link href="/menu" className="cat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80" alt="Wedding cakes" />
            <h3>Wedding Cakes</h3>
          </Link>
          <Link href="/menu" className="cat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&q=80" alt="Birthday cakes" />
            <h3>Birthday Cakes</h3>
          </Link>
        </div>
      </section>

      {/* SIGNATURE INGREDIENTS */}
      <Ingredients />

      {/* PROMOTIONS & HIGHLIGHTS */}
      <Promos />

      {/* WHY CHOOSE US (EDITORIAL CRAFTSMANSHIP GRID) */}
      <WhyChoose />

      {/* POPULAR PRODUCTS */}
      <section className="section">
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="kicker">Fresh From The Oven</span>
          <h2>
            Featured <span className="accent">Signature Bakes</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
            A few customer favourites, freshly prepared for instant pickup, dine-in, or fast home delivery.
          </p>
        </div>
        <div className="prod-grid">
          {featuredProducts.map((prod, idx) => (
            <div key={idx} className="prod-card" style={{ borderRadius: '24px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '220px' }}>
                <img
                  src={prod.image}
                  alt={prod.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: prod.image.includes('wedding_cake.png') ? 'contain' : 'cover',
                    background: prod.image.includes('wedding_cake.png') ? 'var(--cream-deep)' : 'transparent',
                    padding: prod.image.includes('wedding_cake.png') ? '16px' : '0',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'var(--maroon)',
                    color: 'var(--cream)',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '50px',
                  }}
                >
                  {prod.tag}
                </span>
              </div>
              <div className="prod-body" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '18px', fontFamily: 'Fraunces, serif', marginBottom: '8px' }}>
                  {prod.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '14px' }}>
                  <div className="price" style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>
                    {prod.price}
                  </div>
                  <a className="prod-btn" href="tel:09328301710" style={{ padding: '8px 16px', fontSize: '13px' }}>
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <Link className="viewall" href="/menu">
            View Complete Menu & Prices →
          </Link>
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      <section className="section" id="reviews">
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="kicker">Patron Love</span>
          <h2>
            What Our <span className="accent">Customers Say</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
            Rated 4.9 stars across 222+ Google reviews in Motera & Ahmedabad.
          </p>
        </div>
        <div className="reviews-wrap">
          <div className="rating-summary">
            <div className="rs-top">
              <div className="rs-score">4.9</div>
              <div>
                <div className="rs-stars" style={{ letterSpacing: '2px' }}>★★★★★</div>
                <div className="rs-count">Based on 222 Google reviews</div>
              </div>
            </div>
            <div className="bar-row">
              <span>5 Star</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: '92%' }}></div>
              </div>
              <span>92%</span>
            </div>
            <div className="bar-row">
              <span>4 Star</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: '6%' }}></div>
              </div>
              <span>6%</span>
            </div>
            <div className="bar-row">
              <span>3 Star</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: '1%' }}></div>
              </div>
              <span>1%</span>
            </div>
            <div className="bar-row">
              <span>2 Star</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: '0.5%' }}></div>
              </div>
              <span>0%</span>
            </div>
            <div className="bar-row">
              <span>1 Star</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: '0.5%' }}></div>
              </div>
              <span>0%</span>
            </div>
            <div className="update-note">
              <Clock className="icon" />{' '}
              <span>
                <b>Recent review:</b> "Delicious customised cake with soft layers and timely delivery!"
              </span>
            </div>
          </div>
          <div className="testimonial-card">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80"
              alt="Happy customer"
            />
            <div>
              <div className="stars-inline">★★★★★</div>
              <p>
                "I've tried bakeries everywhere, but nothing beats Cake House Motera. The cakes are always
                fresh, perfectly balanced in sweetness, and beautifully customised. Even our midnight surprise order
                was delivered right on the dot."
              </p>
              <div className="who">
                Riddhi Patel <span>Verified customer · Motera, Ahmedabad</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '28px' }}>
          <Link className="link-cta" href="/reviews">
            Read All 220+ Customer Reviews →
          </Link>
        </div>
      </section>

      {/* VISIT US PREVIEW */}
      <section className="section" id="visit">
        <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="kicker">Location & Directions</span>
          <h2>
            Visit <span className="accent">Our Bakery in Motera</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
            Drop by for a warm slice, pick up your custom orders, or get doorstep delivery across Ahmedabad.
          </p>
        </div>
        <div className="visit">
          <div className="visit-info">
            <h2>Get In Touch</h2>
            <p>We'd love to bake for your next sweet celebration.</p>

            <div className="vrow">
              <div className="ic">
                <MapPin className="icon" />
              </div>
              <div>
                <div className="lbl">Bakery Address</div>
                <div className="val">
                  Surmaya Homes, A‑105, Koteshwar Bhat Rd, near Swagat Residency, Motera, Ahmedabad 380005
                </div>
              </div>
            </div>
            <div className="vrow">
              <div className="ic">
                <Clock className="icon" />
              </div>
              <div>
                <div className="lbl">Operating Hours</div>
                <div className="val">
                  Open 7 Days a Week: <b>9:00 AM – 10:00 PM</b>
                </div>
              </div>
            </div>
            <div className="vrow">
              <div className="ic">
                <Phone className="icon" />
              </div>
              <div>
                <div className="lbl">Direct Phone Order</div>
                <div className="val">
                  <a href="tel:09328301710" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>
                    093283 01710
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
              <a
                href="https://maps.google.com/?q=Surmaya+Homes+A-105+Koteshwar+Bhat+Rd+Motera+Ahmedabad+Gujarat+380005"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '13.5px', padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Navigation style={{ width: 15, height: 15 }} /> Open in Maps
              </a>
              <a
                href="https://wa.me/919328301710"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ fontSize: '13.5px', padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <MessageCircle style={{ width: 15, height: 15 }} /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="visit-map">
            <iframe
              src="https://www.google.com/maps?q=Surmaya+Homes+A-105+Koteshwar+Bhat+Rd+Motera+Ahmedabad+Gujarat+380005&output=embed"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
