'use strict';
'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Sparkles, Cake, Check, HeartHandshake } from 'lucide-react';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Celebration Cakes',
    'Pastries & Cupcakes',
    'Wedding Specials',
    'Midnight Treats',
  ];

  const menuItems = [
    {
      id: 1,
      title: 'Chocolate Truffle Cake',
      category: 'Celebration Cakes',
      price: '₹650',
      weight: '500g / 1kg available',
      description: 'Layered with rich dark Belgian chocolate ganache and soft chocolate sponge.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
      badge: 'Bestseller',
      eggless: true,
    },
    {
      id: 2,
      title: 'Customised Birthday Cake',
      category: 'Celebration Cakes',
      price: '₹800',
      weight: '1kg onwards',
      description: 'Handcrafted themed designs, custom messages, and your choice of frosting and flavours.',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80',
      badge: 'Customised',
      eggless: true,
    },
    {
      id: 3,
      title: 'Wedding Cake (Multi-Tiered)',
      category: 'Wedding Specials',
      price: '₹2,200',
      weight: '2kg / 3kg / 5kg',
      description: 'Elegant floral adornments, smooth fondant or fresh buttercream finish for your big day.',
      image: '/images/wedding_cake.png',
      badge: 'Premium',
      eggless: true,
    },
    {
      id: 4,
      title: 'Luxury 3D Decorated Wedding Cake',
      category: 'Wedding Specials',
      price: '₹3,500',
      weight: '3kg onwards',
      description: 'Royal tiers with intricate 3D piping, golden accents and sugar flower arrangements.',
      image: '/images/view-3d-wedding-cake-with-decorations-ornaments-Photoroom.png',
      badge: 'Masterpiece',
      eggless: true,
    },
    {
      id: 5,
      title: 'Assorted Gourmet Cupcakes (Box of 6)',
      category: 'Pastries & Cupcakes',
      price: '₹300',
      weight: '6 Pieces',
      description: 'Vanilla swirl, Belgian chocolate, red velvet, and salted caramel fresh cupcakes.',
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80',
      badge: 'Fresh Daily',
      eggless: true,
    },
    {
      id: 6,
      title: 'Fresh Mint Chocolate Cupcake',
      category: 'Pastries & Cupcakes',
      price: '₹65',
      weight: 'Single Serving',
      description: 'Moist chocolate base topped with refreshing mint-infused whipped buttercream.',
      image: '/images/pas.png',
      badge: 'Popular',
      eggless: true,
    },
    {
      id: 7,
      title: 'Flaky Butter Croissant',
      category: 'Pastries & Cupcakes',
      price: '₹90',
      weight: 'Single Piece',
      description: 'Golden French butter pastry with layered flake and soft, airy interior.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
      badge: 'Morning Fresh',
      eggless: false,
    },
    {
      id: 8,
      title: 'Midnight Delivery Surprise Cake',
      category: 'Midnight Treats',
      price: '₹700',
      weight: '500g / 1kg',
      description: 'Special midnight delivery service with candles, birthday topper, and surprise packaging.',
      image: 'https://images.unsplash.com/photo-1583743089695-4b816a340f82?w=600&q=80',
      badge: 'Midnight Express',
      eggless: true,
    },
    {
      id: 9,
      title: 'Red Velvet Cream Cheese Cake',
      category: 'Celebration Cakes',
      price: '₹750',
      weight: '500g / 1kg',
      description: 'Velvety crimson sponge paired with authentic whipped cream cheese frosting.',
      image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&q=80',
      badge: 'Chef Choice',
      eggless: true,
    },
    {
      id: 10,
      title: 'Pineapple Fresh Cream Gateau',
      category: 'Celebration Cakes',
      price: '₹550',
      weight: '500g / 1kg',
      description: 'Classic light sponge layered with real pineapple chunks and freshly whipped farm cream.',
      image: '/images/hero_cake.png',
      badge: 'Classic',
      eggless: true,
    },
  ];

  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div style={{ paddingTop: '20px' }}>
      {/* MENU HEADER */}
      <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <span className="kicker">Freshly Baked Menu</span>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(32px, 5vw, 48px)', color: 'var(--ink)' }}>
          Explore Our <span className="accent">Delicious Bakes</span>
        </h1>
        <p style={{ maxWidth: '620px', margin: '12px auto 0', lineHeight: 1.6 }}>
          Every cake and pastry is baked to order with pure dairy cream, rich Belgian chocolate, and farm-fresh
          ingredients. Customise flavours, sizes, and decorations to your exact preference.
        </p>
      </div>

      {/* CATEGORY TABS */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'center',
          marginBottom: '40px',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '10px 22px',
              borderRadius: '100px',
              border: activeCategory === cat ? 'none' : '1px solid rgba(126, 31, 43, 0.2)',
              background: activeCategory === cat ? 'var(--maroon)' : '#ffffff',
              color: activeCategory === cat ? 'var(--cream)' : 'var(--ink)',
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 500,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow:
                activeCategory === cat ? '0 6px 18px rgba(126, 31, 43, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENU GRID */}
      <div className="prod-grid">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="prod-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '24px',
              border: '1px solid rgba(43,24,16,0.08)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            <div style={{ position: 'relative', overflow: 'hidden', height: '240px' }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit:
                    item.image.includes('Photoroom') || item.image.includes('pas.png') ? 'contain' : 'cover',
                  background:
                    item.image.includes('Photoroom') || item.image.includes('pas.png')
                      ? 'var(--cream-deep)'
                      : 'transparent',
                  padding: item.image.includes('Photoroom') || item.image.includes('pas.png') ? '16px' : '0',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  background: 'var(--maroon)',
                  color: 'var(--cream)',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '5px 12px',
                  borderRadius: '50px',
                  letterSpacing: '0.04em',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                }}
              >
                {item.badge}
              </span>
              {item.eggless && (
                <span
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    background: 'rgba(255,255,255,0.92)',
                    color: '#2e7d32',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '50px',
                    border: '1px solid #2e7d32',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  🟢 100% Eggless
                </span>
              )}
            </div>
            <div className="prod-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '22px' }}>
              <div
                style={{
                  fontSize: '11.5px',
                  color: 'var(--gold)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {item.category}
              </div>
              <h3 style={{ margin: '6px 0 8px', fontSize: '18.5px', fontFamily: 'Fraunces, serif' }}>
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '13.5px',
                  color: 'var(--ink-soft)',
                  lineHeight: 1.55,
                  marginBottom: '16px',
                  flex: 1,
                }}
              >
                {item.description}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(43,24,16,0.08)',
                }}
              >
                <div>
                  <div className="price" style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>
                    {item.price}
                  </div>
                  <div style={{ fontSize: '11.5px', opacity: 0.7, color: 'var(--ink-soft)' }}>{item.weight}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    className="prod-btn"
                    href="tel:09328301710"
                    title="Call to Order"
                    style={{ padding: '9px 15px', fontSize: '13px' }}
                  >
                    Call
                  </a>
                  <a
                    className="prod-btn"
                    href={`https://wa.me/919328301710?text=Hi!%20I%20would%20like%20to%20order%20the%20${encodeURIComponent(item.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Order on WhatsApp"
                    style={{
                      background: '#25d366',
                      padding: '9px 15px',
                      fontSize: '13px',
                      color: '#fff',
                    }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BESPOKE CUSTOM ORDER ATELIER BANNER */}
      <div
        style={{
          marginTop: '70px',
          background: 'linear-gradient(135deg, #ffffff 0%, var(--cream-deep) 100%)',
          border: '1px solid rgba(126, 31, 43, 0.16)',
          borderRadius: '32px',
          padding: '48px 36px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          boxShadow: '0 20px 50px rgba(43, 24, 16, 0.06)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--maroon)',
            color: 'var(--cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '4px',
          }}
        >
          <Sparkles style={{ width: 28, height: 28, color: 'var(--gold)' }} />
        </div>
        <h2
          style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(26px, 4vw, 36px)',
            color: 'var(--maroon-deep)',
            margin: 0,
          }}
        >
          Have a Custom Design or Dream Cake in Mind?
        </h2>
        <p style={{ maxWidth: '640px', color: 'var(--ink-soft)', fontSize: '15px', lineHeight: 1.65, margin: 0 }}>
          Send us your inspiration photo, Pinterest link, weight, or theme. Master baker Pratiksha will personally
          handcraft your centerpiece for birthdays, anniversaries, weddings, or midnight surprises.
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '10px' }}>
          <a
            href="https://wa.me/919328301710?text=Hi%20Pratiksha!%20I%20want%20to%20order%20a%20customised%20cake."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              background: '#25d366',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 8px 24px rgba(37, 211, 102, 0.3)',
            }}
          >
            <MessageCircle style={{ width: 18, height: 18 }} /> Send Photo on WhatsApp
          </a>
          <a
            href="tel:09328301710"
            className="btn-primary"
            style={{
              background: 'var(--maroon)',
              color: 'var(--cream)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Phone style={{ width: 16, height: 16 }} /> Call: 093283 01710
          </a>
        </div>
      </div>
    </div>
  );
}
