import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Truck, CreditCard, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '16px' }}>
              <span className="brand-mark">
                <Zap size={18} fill="currentColor" />
              </span>
              <span className="brand-wordmark">
                TORQ<span>.</span>
              </span>
            </Link>
            <p className="text-secondary" style={{ fontSize: '0.9rem', maxWidth: '300px', lineHeight: 1.65 }}>
              Performance motorcycles, forged carbon protection, and track-tested upgrades
              delivered showroom-ready to your garage.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '20px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={14} color="var(--accent)" /> 412 Congress Garage Blvd, Austin, TX
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="var(--accent)" /> +1 (512) 555-0194
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="var(--accent)" /> concierge@torqmoto.com
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Motorcycles</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/motorcycles">All Motorcycles</Link></li>
              <li><Link className="footer-link" to="/motorcycles?category=sport">Sport & Supersport</Link></li>
              <li><Link className="footer-link" to="/motorcycles?category=naked">Electric & Naked</Link></li>
              <li><Link className="footer-link" to="/motorcycles?category=cruiser">Cruisers</Link></li>
              <li><Link className="footer-link" to="/motorcycles?category=scrambler">Scramblers</Link></li>
              <li><Link className="footer-link" to="/compare">Compare Models</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Gear & Parts</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/gear">All Gear & Upgrades</Link></li>
              <li><Link className="footer-link" to="/product/stealth-carbon-helmet">Carbon Helmets</Link></li>
              <li><Link className="footer-link" to="/product/urban-armored-riding-jacket">Armored Jackets</Link></li>
              <li><Link className="footer-link" to="/product/akro-carbon-slipon-exhaust">Titanium Exhausts</Link></li>
              <li><Link className="footer-link" to="/product/track-cruise-bundle">Touring Luggage</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/about">About TORQ</Link></li>
              <li><Link className="footer-link" to="/contact">Showrooms & Contact</Link></li>
              <li><Link className="footer-link" to="/contact#faq">Shipping & FAQs</Link></li>
              <li><Link className="footer-link" to="/wishlist">Saved Wishlist</Link></li>
              <li><Link className="footer-link" to="/cart">Your Garage Cart</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Account</h3>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/login">Sign In</Link></li>
              <li><Link className="footer-link" to="/signup">Create Account</Link></li>
              <li><Link className="footer-link" to="/checkout">Checkout</Link></li>
              <li><Link className="footer-link" to="/admin">Admin Console</Link></li>
            </ul>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '22px' }}>
              <span className="badge badge-dark" style={{ width: 'fit-content' }}>
                <ShieldCheck size={12} color="var(--success)" /> 3-Year Warranty
              </span>
              <span className="badge badge-dark" style={{ width: 'fit-content' }}>
                <Truck size={12} color="var(--accent)" /> Insured Delivery
              </span>
              <span className="badge badge-dark" style={{ width: 'fit-content' }}>
                <CreditCard size={12} color="var(--text-secondary)" /> 0% APR Financing
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TORQ MOTO Inc. All rights reserved. Sample showcase store.</span>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <Link to="/about" className="footer-link">Privacy Policy</Link>
            <Link to="/about" className="footer-link">Terms of Sale</Link>
            <Link to="/contact" className="footer-link">Warranty Info</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
