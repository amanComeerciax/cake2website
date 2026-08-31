import React from 'react';
import Link from 'next/link';
import {
  Cake,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Heart,
  UserCheck,
  Car,
  Bike,
  Utensils,
  ShieldCheck,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="luxury-footer">
      {/* TOP: STORE BADGES STRIP */}
      <div className="footer-badges-strip">
        <span className="footer-badge-pill">
          <UserCheck className="pill-icon" /> Women-Owned Business
        </span>
        <span className="footer-badge-pill">
          <Heart className="pill-icon" /> Pure Veg & Eggless Available
        </span>
        <span className="footer-badge-pill">
          <Car className="pill-icon" /> Drive-Through Pickup
        </span>
        <span className="footer-badge-pill">
          <Bike className="pill-icon" /> Express Delivery
        </span>
        <span className="footer-badge-pill">
          <Utensils className="pill-icon" /> Dine-in & Takeaway
        </span>
        <span className="footer-badge-pill">
          <ShieldCheck className="pill-icon" /> 100% Hygiene Certified
        </span>
      </div>

      {/* MAIN 4-COLUMN FOOTER CONTENT */}
      <div className="footer-main-grid">
        {/* COL 1: BRAND STORY & RATINGS */}
        <div className="footer-col brand-col">
          <div className="footer-brand-logo">
            <span className="mark">
              <Cake style={{ width: 20, height: 20 }} />
            </span>
            <span className="brand-name">Cake House Motera</span>
          </div>
          <p className="brand-tagline">
            Artisanal bakery and bespoke cake studio by Pratiksha. Crafted fresh daily in Motera, Ahmedabad with pure
            dairy cream, Belgian chocolate, and meticulous attention to detail.
          </p>
          <div className="footer-rating-card">
            <div className="rating-stars">★★★★★</div>
            <div className="rating-meta">
              <strong>4.9 / 5.0 Rating</strong>
              <span>222+ Verified Google Reviews</span>
            </div>
          </div>
        </div>

        {/* COL 2: QUICK NAVIGATION */}
        <div className="footer-col">
          <h4 className="footer-col-title">Navigation</h4>
          <ul className="footer-links-list">
            <li>
              <Link href="/">Home Page</Link>
            </li>
            <li>
              <Link href="/menu">Bakery Menu & Pricing</Link>
            </li>
            <li>
              <Link href="/reviews">Customer Testimonials</Link>
            </li>
            <li>
              <Link href="/visit">Find Location & Hours</Link>
            </li>
            <li>
              <a
                href="https://wa.me/919328301710?text=Hi%20Pratiksha!%20I%20want%20to%20order%20a%20customised%20cake."
                target="_blank"
                rel="noopener noreferrer"
              >
                Custom Cake Request
              </a>
            </li>
          </ul>
        </div>

        {/* COL 3: SPECIALITIES */}
        <div className="footer-col">
          <h4 className="footer-col-title">Our Specialities</h4>
          <ul className="footer-links-list">
            <li>
              <Link href="/menu">Custom Birthday Cakes</Link>
            </li>
            <li>
              <Link href="/menu">Multi-Tiered Wedding Cakes</Link>
            </li>
            <li>
              <Link href="/menu">Gourmet Pastries & Cupcakes</Link>
            </li>
            <li>
              <Link href="/menu">Midnight Surprise Deliveries</Link>
            </li>
            <li>
              <Link href="/menu">100% Eggless Options Available</Link>
            </li>
          </ul>
        </div>

        {/* COL 4: STORE CONTACT & HOURS */}
        <div className="footer-col contact-col">
          <h4 className="footer-col-title">Visit & Connect</h4>
          <div className="footer-contact-items">
            <div className="f-contact-item">
              <MapPin className="f-icon" />
              <div>
                <strong>Store Address</strong>
                <p>
                  Surmaya Homes, A‑105, Koteshwar Bhat Rd, near Swagat Residency, Motera, Ahmedabad 380005
                </p>
              </div>
            </div>

            <div className="f-contact-item">
              <Clock className="f-icon" />
              <div>
                <strong>Opening Hours</strong>
                <p>Open 7 Days a Week: 9:00 AM – 10:00 PM</p>
              </div>
            </div>

            <div className="f-contact-item">
              <Phone className="f-icon" />
              <div>
                <strong>Call for Orders</strong>
                <p>
                  <a href="tel:09328301710">093283 01710</a>
                </p>
              </div>
            </div>

            <div className="f-contact-item">
              <MessageCircle className="f-icon" />
              <div>
                <strong>WhatsApp Inquiries</strong>
                <p>
                  <a
                    href="https://wa.me/919328301710"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--gold)' }}
                  >
                    Chat directly with Pratiksha →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT & SOCIAL ROW */}
      <div className="footer-bottom-bar">
        <span className="copyright-text">
          © {new Date().getFullYear()} Cake House Motera by Pratiksha. All rights reserved. Handcrafted with passion in
          Ahmedabad.
        </span>
        <div className="footer-social-cluster">
          <a
            href="https://instagram.com/cakehousemotera"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="social-icon-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href="https://wa.me/919328301710"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="social-icon-btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 448 512" fill="currentColor">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
          </a>
          <a
            href="https://maps.google.com/?q=Surmaya+Homes+A-105+Koteshwar+Bhat+Rd+Motera+Ahmedabad+Gujarat+380005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            className="social-icon-btn"
          >
            <MapPin style={{ width: 18, height: 18 }} />
          </a>
        </div>
      </div>
    </footer>
  );
}
