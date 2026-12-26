import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ABOUT_STATS, ABOUT_MILESTONES, PILLARS } from '../data/content';

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>About</span>
          </div>
          <span className="section-eyebrow">Our Story</span>
          <h1 className="section-title" style={{ maxWidth: '820px' }}>
            Built By Riders Who Refuse To Settle For Ordinary
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '640px' }}>
            TORQ MOTO combines motorsport curation, direct-to-garage enclosed logistics, and
            track-certified riding gear into one seamless digital showroom.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="editorial-banner" style={{ minHeight: '380px', marginBottom: '48px' }}>
            <img src="/images/bike-cruiser.jpg" alt="Rider on matte black cruiser" />
            <div className="editorial-banner-overlay" />
            <div className="editorial-banner-content">
              <span className="section-eyebrow">Mission</span>
              <h2 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 800, textTransform: 'uppercase', lineHeight: 0.98, marginBottom: '14px' }}>
                Precision Engineering, Delivered Personal
              </h2>
              <p className="text-secondary">
                Buying a motorcycle online should feel just as thrilling as thumbing the starter
                button. We replaced high-pressure showroom markups with transparent spec telemetry,
                62-point master inspections, and rider-first support.
              </p>
            </div>
          </div>

          <div className="stats-band">
            {ABOUT_STATS.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Timeline</span>
              <h2 className="section-title">How We Got Here</h2>
            </div>
          </div>
          <div className="pillars-grid">
            {ABOUT_MILESTONES.map((m) => (
              <div key={m.year} className="pillar-card">
                <span className="pillar-num">{m.year}</span>
                <h3 className="pillar-title">{m.title}</h3>
                <p className="pillar-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">The TORQ Standard</span>
              <h2 className="section-title">What Sets Us Apart</h2>
            </div>
            <Link to="/motorcycles" className="btn btn-primary">
              Explore Fleet <ArrowRight size={16} />
            </Link>
          </div>
          <div className="pillars-grid">
            {PILLARS.map((p) => (
              <div key={p.num} className="pillar-card">
                <span className="pillar-num">{p.num}</span>
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
