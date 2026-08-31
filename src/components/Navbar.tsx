'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cake, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Visit', href: '/visit' },
  ];

  return (
    <>
      <nav>
        <Link href="/" className="logo">
          <span className="mark">
            <Cake className="icon" style={{ width: 18, height: 18, color: 'var(--cream)' }} />
          </span>
          Cake House Motera
        </Link>
        <div className="navlinks">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'active' : ''}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <a className="navcta" href="tel:09328301710">
          <Phone className="icon" style={{ width: 16, height: 16 }} /> 093283 01710
        </a>
        <button
          className={`hamburger ${isOpen ? 'open' : ''}`}
          id="hamburger-btn"
          aria-label="Open menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`} id="mobile-nav">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <a
          className="mobile-cta"
          href="tel:09328301710"
          onClick={() => setIsOpen(false)}
        >
          <Phone className="icon" style={{ width: 16, height: 16 }} /> Call to Order
        </a>
      </div>
    </>
  );
}
