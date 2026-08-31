'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      src: '/images/hero_cake.png',
      alt: 'Customised cake at Cake House Motera',
    },
    {
      src: '/images/view-3d-wedding-cake-with-decorations-ornaments-Photoroom.png',
      alt: 'Tiered Wedding Cake',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="hero-right">
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          style={{ boxShadow: 'none', background: 'transparent' }}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
        />
      ))}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
