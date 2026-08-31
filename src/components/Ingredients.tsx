import React from 'react';
import { Droplets, Coffee, Egg } from 'lucide-react';

export default function Ingredients() {
  return (
    <section className="section">
      <div className="ingredients">
        <div className="sec-head">
          <span className="kicker">Quality first</span>
          <h2>Our Signature Ingredients</h2>
          <p>
            We believe the best bakes start with the finest ingredients — chosen carefully for flavour and
            consistency in every order.
          </p>
        </div>
        <div className="ing-grid">
          <div className="ing-card">
            <img src="/images/fresh_cream.png" alt="Fresh whipped cream" />
            <div className="ing-card-body">
              <div className="ic">
                <Droplets className="icon" />
              </div>
              <h3>Fresh Cream</h3>
              <p>
                Light, smooth whipped cream for soft frosting and clean, balanced sweetness in every slice.
              </p>
            </div>
          </div>
          <div className="ing-card">
            <img src="/images/belgian_chocolate.png" alt="Belgian chocolate" />
            <div className="ing-card-body">
              <div className="ic">
                <Coffee className="icon" />
              </div>
              <h3>Belgian Chocolate</h3>
              <p>
                Rich, ethically-sourced chocolate that adds deep, indulgent flavour to every bite.
              </p>
            </div>
          </div>
          <div className="ing-card">
            <img src="/images/eggs_flour.png" alt="Farm eggs and flour" />
            <div className="ing-card-body">
              <div className="ic">
                <Egg className="icon" />
              </div>
              <h3>Farm Eggs & Flour</h3>
              <p>
                Freshly milled flour and farm-fresh eggs for soft, fluffy sponge every single time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
