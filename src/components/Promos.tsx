import React from 'react';
import Link from 'next/link';

export default function Promos() {
  return (
    <>
      {/* PROMO 1 */}
      <section className="promo">
        <div>
          <span className="kicker">Made to order</span>
          <h2>
            Custom Celebration <span style={{ color: 'var(--maroon)' }}>Cakes</span>
          </h2>
          <p>
            Our cakes are baked fresh with rich flavours, soft layers, and smooth frosting — perfect for
            birthdays, weddings, or any sweet celebration. Every design is fully customised for your occasion,
            including last-minute and midnight orders.
          </p>
          <a className="link-cta" href="tel:09328301710">
            Order on Call →
          </a>
        </div>
        <img
          src="/images/wedding_cake-Photoroom.png"
          alt="Custom celebration cake"
          style={{
            objectFit: 'contain',
            background: 'transparent',
            boxShadow: 'none',
            borderRadius: 0,
            transform: 'scale(1.15)',
          }}
        />
      </section>

      {/* PROMO 2 */}
      <section className="promo rev">
        <img
          src="/images/pas.png"
          alt="Fresh mint chocolate cupcake"
          style={{
            objectFit: 'contain',
            background: 'transparent',
            boxShadow: 'none',
            borderRadius: 0,
            transform: 'scale(1.15)',
          }}
        />
        <div>
          <span className="kicker">Fresh daily</span>
          <h2>
            Delicious <span style={{ color: 'var(--maroon)' }}>Pastries & Cupcakes</span>
          </h2>
          <p>
            Golden, soft, and full of flavour — our handcrafted pastries and cupcakes are made fresh every
            morning. A perfect treat with your evening chai.
          </p>
          <Link className="link-cta" href="/visit">
            Visit Us →
          </Link>
        </div>
      </section>
    </>
  );
}
