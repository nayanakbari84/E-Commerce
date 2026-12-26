import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  ArrowLeftRight,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  CheckCircle2,
  X,
  Star,
  Maximize2,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    fetchReviews,
    getProductReviews,
    addReview,
  } = useStore();

  const product = getProductBySlug(slug);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Review form state
  const [revName, setRevName] = useState('');
  const [revTitle, setRevTitle] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImg(0);
      setSelectedVariant(product.variants?.[0]?.label || 'Standard');
      setQty(1);
      setActiveTab('specs');
      fetchReviews(product.id);
    }
  }, [slug, product, fetchReviews]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1 className="font-display" style={{ fontSize: '2.4rem', textTransform: 'uppercase', marginBottom: '12px' }}>
              Product Not Found
            </h1>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>
              The motorcycle or gear item you&apos;re looking for may have moved or sold out.
            </p>
            <Link to="/motorcycles" className="btn btn-primary">
              Browse Showroom
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const saved = isInWishlist(product.id);
  const comparing = isInCompare(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const reviews = getProductReviews(product);
  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.type === product.type)).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product.id, qty, selectedVariant, false);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    const ok = await addReview(product.id, {
      author: revName.trim(),
      title: revTitle.trim() || 'Rider Review',
      rating: revRating,
      comment: revComment.trim(),
    });
    if (ok) {
      setRevName('');
      setRevTitle('');
      setRevRating(5);
      setRevComment('');
    }
  };

  return (
    <>
      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={product.type === 'gear' ? '/gear' : '/motorcycles'}>
              {product.type === 'gear' ? 'Gear & Parts' : 'Motorcycles'}
            </Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
          </div>

          <div className="pdp-grid">
            {/* Gallery */}
            <div>
              <div className="pdp-main-image" onClick={() => setLightboxOpen(true)}>
                <img src={gallery[activeImg]} alt={product.name} />
                <div className="product-card-badges">
                  {discount > 0 && <span className="badge badge-accent">Save {discount}%</span>}
                  {product.isNew && <span className="badge badge-dark">2026 Release</span>}
                </div>
                <button
                  type="button"
                  className="card-circle-btn"
                  style={{ position: 'absolute', bottom: '14px', right: '14px' }}
                  aria-label="Zoom image"
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              {gallery.length > 1 && (
                <div className="pdp-thumbs">
                  {gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      className={`pdp-thumb ${activeImg === i ? 'active' : ''}`}
                      onClick={() => setActiveImg(i)}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={img} alt={`${product.name} angle ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}

              {product.highlights && (
                <div className="pdp-telemetry-grid">
                  {product.highlights.map((h) => (
                    <div key={h.label} className="telemetry-box">
                      <div className="telemetry-val">{h.value}</div>
                      <div className="telemetry-lbl">{h.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Buy Box */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {product.brand}
                </span>
                <span className="badge badge-success">
                  <CheckCircle2 size={11} /> In Stock
                </span>
              </div>

              <h1 className="pdp-title">{product.name}</h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <RatingStars rating={product.rating} size={16} count={reviews.length + product.reviewCount - (product.reviews?.length || 0)} />
                <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
                  SKU: {product.id.toUpperCase()}
                </span>
              </div>

              <p className="text-secondary" style={{ marginTop: '16px', lineHeight: 1.65 }}>
                {product.shortDesc}
              </p>

              <div className="pdp-price-row">
                <span className="pdp-price">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="pdp-price-old">{formatPrice(product.originalPrice)}</span>
                    <span className="badge badge-accent">
                      Save {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              {product.type === 'motorcycle' && (
                <div className="font-mono text-muted" style={{ fontSize: '0.8rem', marginBottom: '20px' }}>
                  Or est. <strong style={{ color: 'var(--text-primary)' }}>{formatPrice(Math.round(product.price / 48))}/mo</strong> for 48 mos at 0% APR financing.
                </div>
              )}

              {/* Variant Selector */}
              {product.variants?.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <div className="form-label" style={{ marginBottom: '4px' }}>
                    {product.type === 'gear' && selectedVariant.startsWith('Size') ? 'Select Size' : 'Finish / Option'}:{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>{selectedVariant}</strong>
                  </div>
                  <div className="pdp-variants">
                    {product.variants.map((v) => (
                      <button
                        key={v.label}
                        type="button"
                        className={`variant-swatch ${selectedVariant === v.label ? 'active' : ''}`}
                        onClick={() => setSelectedVariant(v.label)}
                      >
                        <span className="swatch-dot" style={{ backgroundColor: v.swatch }} />
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '14px' }}>
                <div className="qty-stepper">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                    <Minus size={15} />
                  </button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ flex: 1, minWidth: '180px' }}
                  onClick={() => addToCart(product.id, qty, selectedVariant, true)}
                >
                  <ShoppingBag size={18} /> Add to Cart
                </button>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ flex: 1, minWidth: '160px' }}
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  className={`btn ${saved ? 'btn-outline-accent' : 'btn-secondary'}`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                  {saved ? 'Saved' : 'Wishlist'}
                </button>

                {product.type === 'motorcycle' && (
                  <button
                    type="button"
                    className={`btn ${comparing ? 'btn-outline-accent' : 'btn-secondary'}`}
                    onClick={() => toggleCompare(product.id)}
                  >
                    <ArrowLeftRight size={16} />
                    {comparing ? 'Comparing' : 'Compare'}
                  </button>
                )}
              </div>

              <div className="surface-card" style={{ padding: '16px 20px', display: 'grid', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.88rem' }}>
                  <Truck size={18} color="var(--accent)" />
                  <span>
                    {product.type === 'motorcycle'
                      ? 'White-glove enclosed carrier dispatch in 3–5 business days'
                      : 'Free express insured shipping on orders over $500'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.88rem' }}>
                  <ShieldCheck size={18} color="var(--success)" />
                  <span>
                    {product.type === 'motorcycle'
                      ? '3-year factory warranty + 62-point pre-delivery inspection'
                      : 'Authentic certified gear with 30-day free exchanges'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Tabs */}
          <div style={{ marginTop: '64px' }}>
            <div className="tabs-bar" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'specs'}
                className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                onClick={() => setActiveTab('specs')}
              >
                Technical Specs
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'desc'}
                className={`tab-btn ${activeTab === 'desc' ? 'active' : ''}`}
                onClick={() => setActiveTab('desc')}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'reviews'}
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Rider Reviews ({reviews.length})
              </button>
            </div>

            {activeTab === 'specs' && (
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key}>
                      <th>{key}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'desc' && (
              <div className="surface-card" style={{ maxWidth: '820px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                <h3 className="font-display" style={{ fontSize: '1.8rem', color: 'var(--text-primary)', textTransform: 'uppercase', marginBottom: '12px' }}>
                  Engineered Without Compromise
                </h3>
                <p style={{ marginBottom: '16px' }}>{product.description}</p>
                <p>
                  Every {product.brand} unit purchased through TORQ MOTO undergoes our signature
                  pre-delivery quality verification and arrives backed by our concierge support
                  specialists.
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="two-col-layout">
                <div style={{ display: 'grid', gap: '16px' }}>
                  {reviews.map((rev) => (
                    <article key={rev.id} className="surface-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <RatingStars rating={rev.rating} size={14} />
                        <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                          {rev.date}
                        </span>
                      </div>
                      <h4 style={{ fontWeight: 600, marginBottom: '6px' }}>{rev.title}</h4>
                      <p className="text-secondary" style={{ fontSize: '0.92rem', marginBottom: '10px' }}>
                        {rev.comment}
                      </p>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        — {rev.author} · <span style={{ color: 'var(--success)' }}>Verified Buyer</span>
                      </div>
                    </article>
                  ))}
                </div>

                <form className="surface-card" onSubmit={handleReviewSubmit} style={{ display: 'grid', gap: '14px' }}>
                  <h3 className="font-display" style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>
                    Write a Review
                  </h3>
                  <div className="form-group">
                    <label className="form-label">Your Rating</label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRevRating(n)}
                          aria-label={`Rate ${n} stars`}
                        >
                          <Star
                            size={22}
                            fill={n <= revRating ? '#FF4D00' : 'transparent'}
                            stroke={n <= revRating ? '#FF4D00' : '#52525B'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="rev-name">Name</label>
                    <input
                      id="rev-name"
                      type="text"
                      className="form-input"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="Alex Rider"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="rev-title">Headline</label>
                    <input
                      id="rev-title"
                      type="text"
                      className="form-input"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                      placeholder="Incredible handling!"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="rev-comment">Review</label>
                    <textarea
                      id="rev-comment"
                      className="form-textarea"
                      required
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      placeholder="Share your experience with this product..."
                      style={{ minHeight: '90px' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">
                    Submit Review
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div style={{ marginTop: '72px' }}>
              <div className="section-header" style={{ marginBottom: '28px' }}>
                <div>
                  <span className="section-eyebrow">You Might Also Like</span>
                  <h2 className="section-title" style={{ fontSize: '2.2rem' }}>
                    Related Machines &amp; Gear
                  </h2>
                </div>
              </div>
              <div className="product-grid">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox-backdrop" onClick={() => setLightboxOpen(false)}>
          <button
            className="card-circle-btn"
            style={{ position: 'absolute', top: '20px', right: '20px' }}
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen image"
          >
            <X size={20} />
          </button>
          <img
            src={gallery[activeImg]}
            alt={product.name}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
