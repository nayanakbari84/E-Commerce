import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  ArrowLeftRight,
  Fuel,
  Calendar,
  Gauge,
  Bike,
  Cpu,
  Zap,
} from 'lucide-react';
import { MOTORCYCLES, GEAR_ITEMS } from '../data/products';
import { TESTIMONIALS } from '../data/content';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ProductCard';

const ENGINEERING_CHAPTERS = [
  {
    id: 'exhaust',
    num: '01',
    title: 'Titanium & Carbon Craft',
    metric: '1.8 KG',
    metricLabel: 'Autoclave Carbon Silencer',
    desc: 'Every millimeter is sculpted for mass centralization. Hand-laid 3K twill carbon fiber meets TIG-welded Grade-5 titanium headers—dropping 3.4 kg off the tail while sharpening throttle response.',
    image: '/images/gear-exhaust.jpg',
    ctaLabel: 'Explore Upgrades',
    ctaTo: '/gear',
  },
  {
    id: 'track',
    num: '02',
    title: '6-Axis Cornering Telemetry',
    metric: '62-PT',
    metricLabel: 'Pre-Delivery Track Check',
    desc: 'Before any machine leaves our floor, master technicians verify torque specs, ECU mapping, and suspension sag so your bike arrives dialed for canyon apexes or circuit sessions.',
    image: '/images/banner-track.jpg',
    ctaLabel: 'Compare Telemetry',
    ctaTo: '/compare',
  },
  {
    id: 'electric',
    num: '03',
    title: 'Instant Electric Torque',
    metric: '3.0 SEC',
    metricLabel: '0–60 MPH Zero-Clutch Thrust',
    desc: 'Experience silent, uninterrupted acceleration from zero RPM. High-density battery architecture lowers the center of gravity for effortless, intuitive lean transitions.',
    image: '/images/bike-custom.jpg',
    ctaLabel: 'View Electric Fleet',
    ctaTo: '/motorcycles?category=naked',
  },
];

const FLEET_TABS = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Sport' },
  { id: 'naked', label: 'Electric' },
  { id: 'cruiser', label: 'Cruiser' },
  { id: 'scrambler', label: 'Scrambler' },
];

export default function HomePage() {
  const { addToCart } = useStore();
  const [heroIndex, setHeroIndex] = useState(1);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [fleetFilter, setFleetFilter] = useState('all');
  const [chapterIdx, setChapterIdx] = useState(0);

  const spotlightBikes = MOTORCYCLES.slice(0, 5);
  const currentBike = spotlightBikes[heroIndex];
  const prevIndex = (heroIndex - 1 + spotlightBikes.length) % spotlightBikes.length;
  const nextIndex = (heroIndex + 1) % spotlightBikes.length;
  const prevBike = spotlightBikes[prevIndex];
  const nextBike = spotlightBikes[nextIndex];

  const featuredGear = GEAR_ITEMS[1] || GEAR_ITEMS[0];
  const variants = currentBike.variants || [{ label: 'Standard', swatch: '#18181B' }];
  const activeVariant = variants[selectedColorIdx] || variants[0];
  const styleSurcharge = selectedColorIdx > 0 ? 140 : 0;

  const filteredFleet =
    fleetFilter === 'all'
      ? MOTORCYCLES.slice(0, 6)
      : MOTORCYCLES.filter((b) => b.category === fleetFilter);

  const activeChapter = ENGINEERING_CHAPTERS[chapterIdx];

  const goPrev = () => {
    setHeroIndex(prevIndex);
    setSelectedColorIdx(0);
  };

  const goNext = () => {
    setHeroIndex(nextIndex);
    setSelectedColorIdx(0);
  };

  const nameParts = currentBike.name.split(' ');
  const firstPart = nameParts.slice(0, -1).join(' ') || currentBike.name;
  const highlightPart = nameParts.length > 1 ? nameParts[nameParts.length - 1] : currentBike.brand;

  return (
    <>
      {/* 01 · INTERACTIVE SHOWROOM STAGE */}
      <section className="showroom-hero">
        <div className="container">
          <div className="showroom-hero-top">
            <div>
              <h1 className="showroom-title">
                {firstPart} <span>{highlightPart}</span>
              </h1>
              <p className="text-secondary" style={{ fontSize: '0.95rem', marginTop: '6px' }}>
                {currentBike.brand} · {currentBike.shortDesc}
              </p>
            </div>

            <div className="showroom-price-block">
              <div className="showroom-price">{formatPrice(currentBike.price + styleSurcharge)}</div>
              <Link
                to="/motorcycles"
                className="text-secondary"
                style={{ fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}
              >
                Explore bikes by price <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="showroom-stage">
            <button
              type="button"
              className="showroom-peek"
              onClick={goPrev}
              aria-label={`View previous motorcycle: ${prevBike.name}`}
              title={prevBike.name}
            >
              <img src={prevBike.image} alt={prevBike.name} />
            </button>

            <Link to={`/product/${currentBike.slug}`} className="showroom-center-card" aria-label={`Inspect ${currentBike.name}`}>
              <img key={currentBike.id} src={currentBike.image} alt={currentBike.name} />
            </Link>

            <button
              type="button"
              className="showroom-peek"
              onClick={goNext}
              aria-label={`View next motorcycle: ${nextBike.name}`}
              title={nextBike.name}
            >
              <img src={nextBike.image} alt={nextBike.name} />
            </button>
          </div>

          <div className="showroom-carousel-controls">
            <div className="carousel-pill-btn">
              <button type="button" className="carousel-arrow-btn" onClick={goPrev} aria-label="Previous motorcycle">
                <ArrowLeft size={16} />
              </button>
              <span className="font-mono text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                0{heroIndex + 1} / 0{spotlightBikes.length}
              </span>
              <button type="button" className="carousel-arrow-btn" onClick={goNext} aria-label="Next motorcycle">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* 3-Column Modular Bento Dock */}
          <div className="bento-dock">
            <div className="bento-card bento-gear-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
                <span className="text-muted" style={{ fontSize: '0.8rem', lineHeight: 1.35, maxWidth: '150px' }}>
                  {featuredGear.name}
                </span>
                <span className="font-mono" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                  {formatPrice(featuredGear.price)}
                </span>
                <button
                  type="button"
                  className="nav-pill-cta"
                  style={{ padding: '8px 18px', fontSize: '0.8rem' }}
                  onClick={() => addToCart(featuredGear.id, 1, featuredGear.variants?.[0]?.label, true)}
                >
                  Buy Now
                </button>
              </div>
              <Link to={`/product/${featuredGear.slug}`}>
                <img src={featuredGear.image} alt={featuredGear.name} />
              </Link>
            </div>

            <div className="bento-specs-grid">
              <div className="bento-spec-cell">
                <Fuel size={16} color="var(--text-muted)" />
                <span className="bento-spec-val">
                  {currentBike.numericSpecs?.cc === 0 ? 'Electric' : 'Petrol'}
                </span>
                <span className="bento-spec-lbl">Fuel type</span>
              </div>
              <div className="bento-spec-cell">
                <Calendar size={16} color="var(--text-muted)" />
                <span className="bento-spec-val">2026</span>
                <span className="bento-spec-lbl">Year</span>
              </div>
              <div className="bento-spec-cell">
                <Gauge size={16} color="var(--text-muted)" />
                <span className="bento-spec-val">{currentBike.numericSpecs?.zeroToSixty}s</span>
                <span className="bento-spec-lbl">0–60 mph</span>
              </div>
              <div className="bento-spec-cell">
                <Bike size={16} color="var(--text-muted)" />
                <span className="bento-spec-val" style={{ textTransform: 'capitalize' }}>
                  {currentBike.category}
                </span>
                <span className="bento-spec-lbl">Body style</span>
              </div>
              <div className="bento-spec-cell">
                <Cpu size={16} color="var(--text-muted)" />
                <span className="bento-spec-val">
                  {currentBike.numericSpecs?.cc === 0 ? '15.5 kWh' : `${currentBike.numericSpecs?.cc} cc`}
                </span>
                <span className="bento-spec-lbl">Engine</span>
              </div>
              <div className="bento-spec-cell">
                <Zap size={16} color="var(--text-muted)" />
                <span className="bento-spec-val">{currentBike.numericSpecs?.hp} HP</span>
                <span className="bento-spec-lbl">Peak output</span>
              </div>
            </div>

            <div className="bento-card bento-style-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.4, color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Your bike, your style</strong> —{' '}
                  {activeVariant.label} finish.
                </p>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {styleSurcharge > 0 ? `+${formatPrice(styleSurcharge)}` : 'Included'}
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ borderRadius: '999px', padding: '7px 14px', fontSize: '0.75rem' }}
                    onClick={() => addToCart(currentBike.id, 1, activeVariant.label, true)}
                  >
                    Reserve
                  </button>
                  <Link
                    to={`/product/${currentBike.slug}`}
                    className="btn btn-secondary btn-sm"
                    style={{ borderRadius: '999px', padding: '7px 14px', fontSize: '0.75rem' }}
                  >
                    Details
                  </Link>
                </div>
              </div>

              <div className="bento-swatches-col" role="radiogroup" aria-label="Bike color options">
                {variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    className={`bento-swatch-btn ${selectedColorIdx === idx ? 'active' : ''}`}
                    style={{ backgroundColor: v.swatch }}
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select ${v.label}`}
                    title={v.label}
                  >
                    {selectedColorIdx === idx && (
                      <Check
                        size={11}
                        color={v.swatch.toLowerCase() === '#f4f4f5' || v.swatch.toLowerCase() === '#e4e4e7' ? '#111114' : '#ffffff'}
                        strokeWidth={3}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · CURATED FLEET */}
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-eyebrow">01 · The Fleet</span>
              <h2 className="section-title">Selected Machines</h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {FLEET_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`pill-btn ${fleetFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setFleetFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
              <Link to="/motorcycles" className="btn btn-ghost btn-sm" style={{ marginLeft: '6px' }}>
                Full Catalog <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="product-grid product-grid-3">
            {filteredFleet.map((bike) => (
              <ProductCard key={bike.id} product={bike} />
            ))}
          </div>
        </div>
      </section>

      {/* 03 · INTERACTIVE ENGINEERING & ANATOMY */}
      <section className="section section-alt">
        <div className="container">
          <div className="anatomy-grid">
            <div className="anatomy-nav">
              <span className="section-eyebrow">02 · Engineering</span>
              <h2 className="section-title" style={{ marginBottom: '24px' }}>
                Form Follows Velocity
              </h2>

              <div className="anatomy-chapters">
                {ENGINEERING_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    className={`anatomy-chapter-btn ${chapterIdx === idx ? 'active' : ''}`}
                    onClick={() => setChapterIdx(idx)}
                  >
                    <span className="font-mono anatomy-chapter-num">{ch.num}</span>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <div className="anatomy-chapter-title">{ch.title}</div>
                      {chapterIdx === idx && (
                        <p className="anatomy-chapter-desc">{ch.desc}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div style={{ marginTop: '28px' }}>
                <Link to={activeChapter.ctaTo} className="btn btn-primary" style={{ borderRadius: '999px' }}>
                  {activeChapter.ctaLabel} <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="anatomy-visual">
              <img key={activeChapter.id} src={activeChapter.image} alt={activeChapter.title} />
              <div className="anatomy-metric-pill">
                <span className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {activeChapter.metric}
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  {activeChapter.metricLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · HARDWARE & ARMOR */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">03 · Hardware &amp; Armor</span>
              <h2 className="section-title">Rider Equipment</h2>
            </div>
            <Link to="/gear" className="btn btn-secondary btn-sm" style={{ borderRadius: '999px' }}>
              All Equipment <ArrowRight size={14} />
            </Link>
          </div>

          <div className="product-grid">
            {GEAR_ITEMS.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 05 · EDITORIAL DISPATCHES & CLOSING STATEMENT */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">04 · Rider Dispatches</span>
              <h2 className="section-title">From The Paddock</h2>
            </div>
          </div>

          <div className="dispatches-grid">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="dispatch-card">
                <div className="font-mono text-muted" style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {t.bike} · {t.date}
                </div>
                <p className="dispatch-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="dispatch-author">
                  <strong>{t.name}</strong>
                  <span className="text-muted">{t.role}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="closing-statement">
            <div>
              <span className="section-eyebrow">Compare &amp; Configure</span>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)', fontWeight: 800, textTransform: 'uppercase', lineHeight: 0.94 }}>
                Compare Three Machines Side By Side
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/compare" className="btn btn-primary btn-lg" style={{ borderRadius: '999px' }}>
                <ArrowLeftRight size={17} /> Launch Comparison
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg" style={{ borderRadius: '999px' }}>
                Book Test Ride
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
