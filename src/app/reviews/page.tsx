'use strict';
'use client';

import React, { useState } from 'react';
import { Star, CheckCircle, Clock, ExternalLink } from 'lucide-react';

export default function ReviewsPage() {
  const [filter, setFilter] = useState('All');

  const reviews = [
    {
      id: 1,
      name: 'Riddhi Patel',
      location: 'Motera, Ahmedabad',
      rating: 5,
      date: '2 weeks ago',
      category: 'Birthday Cakes',
      comment:
        'Ordered a custom theme cake for my daughter’s 5th birthday. The design was identical to the picture I sent, and the chocolate truffle flavour was heavenly! Moist, fresh, and not overly sweet.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    },
    {
      id: 2,
      name: 'Aakash Sharma',
      location: 'Chandkheda, Ahmedabad',
      rating: 5,
      date: '1 month ago',
      category: 'Midnight Delivery',
      comment:
        'Called them at 10 PM for a midnight surprise delivery in Motera. They baked a fresh pineapple cake and delivered it exactly at 12:00 AM with candles and birthday toppers. Truly amazing customer service by Pratiksha!',
      verified: true,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    },
    {
      id: 3,
      name: 'Pooja Mehta',
      location: 'Sabarmati, Ahmedabad',
      rating: 5,
      date: '3 months ago',
      category: 'Wedding Cakes',
      comment:
        'Cake House Motera created our 3-tier wedding cake. It was breathtakingly beautiful with edible sugar flowers and soft vanilla bean raspberry filling. All our wedding guests were asking where the cake was from!',
      verified: true,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    },
    {
      id: 4,
      name: 'Dr. Hardik Joshi',
      location: 'Motera, Ahmedabad',
      rating: 5,
      date: '4 months ago',
      category: 'Pastries & Cupcakes',
      comment:
        'Their cupcakes and croissants are our weekend family routine. Always warm and fresh right out of the oven. The mint chocolate cupcake is to die for!',
      verified: true,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
    {
      id: 5,
      name: 'Sneha Shah',
      location: 'Koteshwar, Ahmedabad',
      rating: 5,
      date: '6 months ago',
      category: 'Birthday Cakes',
      comment:
        'Best bakery in the Motera / Koteshwar area. High hygiene standards, premium ingredients, and 100% vegetarian options available upon request.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
    },
    {
      id: 6,
      name: 'Karan Dave',
      location: 'Ahmedabad',
      rating: 5,
      date: '8 months ago',
      category: 'Pastries & Cupcakes',
      comment:
        'Tried the Red Velvet jar and Belgian chocolate cake slice. Super smooth frosting and top-notch sponge texture. 10/10 recommended!',
      verified: true,
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&q=80',
    },
  ];

  const categories = ['All', 'Birthday Cakes', 'Midnight Delivery', 'Wedding Cakes', 'Pastries & Cupcakes'];

  const filteredReviews =
    filter === 'All' ? reviews : reviews.filter((r) => r.category === filter);

  return (
    <div style={{ paddingTop: '20px' }}>
      {/* REVIEWS HEADER */}
      <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <span className="kicker">Loved by 200+ Foodies</span>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(32px, 5vw, 48px)', color: 'var(--ink)' }}>
          Customer <span className="accent">Reviews & Stories</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
          Discover what our patrons in Motera and across Ahmedabad say about our handcrafted cakes, freshness, and
          reliable delivery.
        </p>
      </div>

      {/* RATING BREAKDOWN CARD */}
      <div className="reviews-wrap" style={{ marginBottom: '40px' }}>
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
          <div className="update-note" style={{ marginTop: '16px' }}>
            <Clock className="icon" />{' '}
            <span>
              <b>Live Feedback:</b> 100% positive reviews on cake customisation & taste.
            </span>
          </div>
        </div>

        {/* GOOGLE BADGE CARD */}
        <div
          style={{
            background: 'var(--cream-deep)',
            border: '1px solid rgba(43,24,16,0.12)',
            borderRadius: '24px',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px', color: '#4285F4', fontWeight: 700 }}>G</span>
            <span style={{ fontSize: '24px', color: '#EA4335', fontWeight: 700 }}>o</span>
            <span style={{ fontSize: '24px', color: '#FBBC05', fontWeight: 700 }}>o</span>
            <span style={{ fontSize: '24px', color: '#4285F4', fontWeight: 700 }}>g</span>
            <span style={{ fontSize: '24px', color: '#34A853', fontWeight: 700 }}>l</span>
            <span style={{ fontSize: '24px', color: '#EA4335', fontWeight: 700 }}>e</span>
            <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--ink)' }}> Verified Bakery</span>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            Cake House Motera by Pratiksha is rated <b>4.9 / 5.0</b> stars on Google Maps with 220+ verified local
            reviews.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Cake+House+Motera+Surmaya+Homes+Ahmedabad"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', alignSelf: 'flex-start' }}
          >
            Leave a Review on Google <ExternalLink style={{ width: 16, height: 16 }} />
          </a>
        </div>
      </div>

      {/* FILTER BUTTONS */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          justifyContent: 'center',
          marginBottom: '32px',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '100px',
              border: filter === cat ? 'none' : '1px solid rgba(126, 31, 43, 0.2)',
              background: filter === cat ? 'var(--maroon)' : 'rgba(251, 241, 225, 0.8)',
              color: filter === cat ? 'var(--cream)' : 'var(--ink)',
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 500,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* REVIEWS LIST */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '40px',
        }}
      >
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            style={{
              background: '#fff',
              borderRadius: '20px',
              border: '1px solid rgba(43,24,16,0.1)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div className="stars-inline">★★★★★</div>
                <span style={{ fontSize: '11px', color: 'var(--ink-soft)', opacity: 0.7 }}>{rev.date}</span>
              </div>
              <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--ink)', fontStyle: 'italic', marginBottom: '16px' }}>
                "{rev.comment}"
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '12px', borderTop: '1px solid rgba(43,24,16,0.06)' }}>
              <img
                src={rev.image}
                alt={rev.name}
                style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {rev.name}
                  {rev.verified && <CheckCircle style={{ width: 14, height: 14, color: '#34A853' }} />}
                </div>
                <div style={{ fontSize: '12px', opacity: 0.7, color: 'var(--ink-soft)' }}>
                  {rev.location} · <span style={{ color: 'var(--maroon)', fontWeight: 500 }}>{rev.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
