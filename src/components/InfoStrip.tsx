import React from 'react';
import { MapPin, Clock, Phone, Heart, UserCheck, Car, Bike, Utensils } from 'lucide-react';

export default function InfoStrip() {
  return (
    <section>
      <div className="info-strip">
        <div className="info-item">
          <div className="ic">
            <MapPin className="icon" />
          </div>
          <div>
            <div className="lbl">Address</div>
            <div className="val">
              Surmaya Homes, A‑105, Koteshwar Bhat Rd, near Swagat Residency, Motera, Ahmedabad, Gujarat 380005
            </div>
          </div>
        </div>
        <div className="info-item">
          <div className="ic">
            <Clock className="icon" />
          </div>
          <div>
            <div className="lbl">Hours</div>
            <div className="val">Open now · Closes 10 PM</div>
          </div>
        </div>
        <div className="info-item">
          <div className="ic">
            <Phone className="icon" />
          </div>
          <div>
            <div className="lbl">Phone</div>
            <div className="val">
              <a href="tel:09328301710" style={{ color: 'inherit', textDecoration: 'none' }}>
                093283 01710
              </a>
            </div>
          </div>
        </div>
        <div className="info-item">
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
            <div className="lbl">Instagram</div>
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
      </div>
      <div className="badges">
        <span className="badge">
          <Heart className="icon" /> Pure Veg & Eggless Options
        </span>
        <span className="badge">
          <UserCheck className="icon" /> Women-owned
        </span>
        <span className="badge">
          <Car className="icon" /> Drive‑through
        </span>
        <span className="badge">
          <Bike className="icon" /> Delivery
        </span>
        <span className="badge">
          <Utensils className="icon" /> Dine‑in
        </span>
      </div>
    </section>
  );
}
