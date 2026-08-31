import React from 'react';
import { MapPin, Clock, Phone, Navigation, Car, Bike, Utensils, ShieldCheck, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Visit & Contact — Cake House Motera by Pratiksha',
  description:
    'Find our location in Motera, Ahmedabad. Check opening hours, get driving directions, and contact us for customised cake orders.',
};

export default function VisitPage() {
  const hours = [
    { day: 'Monday', time: '9:00 AM – 10:00 PM', current: false },
    { day: 'Tuesday', time: '9:00 AM – 10:00 PM', current: true },
    { day: 'Wednesday', time: '9:00 AM – 10:00 PM', current: false },
    { day: 'Thursday', time: '9:00 AM – 10:00 PM', current: false },
    { day: 'Friday', time: '9:00 AM – 10:00 PM', current: false },
    { day: 'Saturday', time: '9:00 AM – 10:00 PM', current: false },
    { day: 'Sunday', time: '9:00 AM – 10:00 PM', current: false },
  ];

  return (
    <div style={{ paddingTop: '20px' }}>
      {/* HEADER */}
      <div className="sec-head" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <span className="kicker">Visit Our Bakery</span>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(32px, 5vw, 48px)', color: 'var(--ink)' }}>
          Find & Connect With <span className="accent">Cake House Motera</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '12px auto 0' }}>
          Drop in for fresh pastries and coffee, pick up your pre-ordered celebration cakes, or request fast local
          delivery across Ahmedabad.
        </p>
      </div>

      {/* MAIN VISIT CARD (SPLIT LAYOUT) */}
      <div className="visit" style={{ marginBottom: '48px' }}>
        <div className="visit-info">
          <h2>Store Information</h2>
          <p>We are delighted to welcome you to our shop in Motera.</p>

          <div className="vrow">
            <div className="ic">
              <MapPin className="icon" />
            </div>
            <div>
              <div className="lbl">Store Address</div>
              <div className="val">
                Surmaya Homes, A‑105, Koteshwar Bhat Rd, near Swagat Residency, Motera, Ahmedabad, Gujarat 380005
              </div>
            </div>
          </div>

          <div className="vrow">
            <div className="ic">
              <Clock className="icon" />
            </div>
            <div>
              <div className="lbl">Operating Hours · Open 7 Days</div>
              <div className="hours-table">
                {hours.map((h, i) => (
                  <div key={i} className={h.current ? 'today' : ''}>
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="vrow">
            <div className="ic">
              <Phone className="icon" />
            </div>
            <div>
              <div className="lbl">Phone / WhatsApp Inquiries</div>
              <div className="val">
                <a href="tel:09328301710" style={{ color: 'inherit', textDecoration: 'none' }}>
                  093283 01710
                </a>
              </div>
            </div>
          </div>

          <div className="vrow">
            <div className="ic">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <div>
              <div className="lbl">Instagram Updates</div>
              <div className="val">
                <a
                  href="https://instagram.com/cakehousemotera"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  instagram.com/cakehousemotera
                </a>
              </div>
            </div>
          </div>

          <div className="service-tags">
            <span className="service-tag">
              <Car className="icon" /> Drive-through
            </span>
            <span className="service-tag">
              <Bike className="icon" /> Fast Delivery
            </span>
            <span className="service-tag">
              <Utensils className="icon" /> Dine-in
            </span>
          </div>

          <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="https://maps.google.com/?q=Surmaya+Homes+A-105+Koteshwar+Bhat+Rd+Motera+Ahmedabad+Gujarat+380005"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <Navigation style={{ width: 16, height: 16 }} /> Open in Google Maps
            </a>
            <a
              href="https://wa.me/919328301710?text=Hi%20Cake%20House%20Motera!%20I%20have%20an%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{
                borderColor: 'var(--cream)',
                color: 'var(--cream)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <MessageCircle style={{ width: 16, height: 16 }} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="visit-map">
          <iframe
            src="https://www.google.com/maps?q=Surmaya+Homes+A-105+Koteshwar+Bhat+Rd+Motera+Ahmedabad+Gujarat+380005&output=embed"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ width: '100%', height: '100%', minHeight: '450px', border: 0 }}
          ></iframe>
        </div>
      </div>

      {/* HIGHLIGHT FEATURES */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}
      >
        <div
          style={{
            background: 'var(--cream-deep)',
            padding: '24px',
            borderRadius: '20px',
            border: '1px solid rgba(43,24,16,0.08)',
          }}
        >
          <h3 style={{ fontSize: '18px', marginBottom: '8px', color: 'var(--maroon)' }}>
            🚗 Easy Parking & Drive-Through
          </h3>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
            Convenient curb-side pickup and easy parking at Surmaya Homes complex for quick cake pickups.
          </p>
        </div>
        <div
          style={{
            background: 'var(--cream-deep)',
            padding: '24px',
            borderRadius: '20px',
            border: '1px solid rgba(43,24,16,0.08)',
          }}
        >
          <h3 style={{ fontSize: '18px', marginBottom: '8px', color: 'var(--maroon)' }}>
            🌙 Midnight Delivery
          </h3>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
            Surprise your loved ones with guaranteed midnight cake delivery right to their doorstep in Motera and
            nearby areas.
          </p>
        </div>
        <div
          style={{
            background: 'var(--cream-deep)',
            padding: '24px',
            borderRadius: '20px',
            border: '1px solid rgba(43,24,16,0.08)',
          }}
        >
          <h3 style={{ fontSize: '18px', marginBottom: '8px', color: 'var(--maroon)' }}>
            🛡️ 100% Hygiene Certified
          </h3>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--ink-soft)' }}>
            Baked in a clean, sanitized kitchen with pure vegetarian preparation standards available.
          </p>
        </div>
      </div>
    </div>
  );
}
