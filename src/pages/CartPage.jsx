import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Heart, ShoppingBag, Tag, ArrowRight, X, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartDiscount,
    promoCode,
    activePromo,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    isInWishlist,
    applyPromoCode,
    removePromoCode,
  } = useStore();
  const [codeInput, setCodeInput] = useState('');
  const navigate = useNavigate();

  const shippingCost = cartSubtotal === 0 ? 0 : cartSubtotal >= 500 ? 0 : 49;
  const taxEstimate = Math.round((cartSubtotal - cartDiscount) * 0.06);
  const grandTotal = Math.max(0, cartSubtotal - cartDiscount + shippingCost + taxEstimate);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    if (applyPromoCode(codeInput)) {
      setCodeInput('');
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>Shopping Cart</span>
          </div>
          <span className="section-eyebrow">Your Garage</span>
          <h1 className="section-title">Shopping Cart ({cartCount})</h1>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <ShoppingBag size={30} />
              </div>
              <h2 className="font-display" style={{ fontSize: '2rem', textTransform: 'uppercase', marginBottom: '10px' }}>
                Your Garage Is Empty
              </h2>
              <p className="text-secondary" style={{ maxWidth: '420px', margin: '0 auto 24px' }}>
                Add motorcycles, carbon exhausts, or protective riding gear to start building your
                order.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/motorcycles" className="btn btn-primary">
                  Explore Motorcycles
                </Link>
                <Link to="/gear" className="btn btn-secondary">
                  Shop Gear &amp; Parts
                </Link>
              </div>
            </div>
          ) : (
            <div className="two-col-layout">
              {/* Line Items */}
              <div style={{ display: 'grid', gap: '14px' }}>
                {cartItems.map((item) => {
                  const saved = isInWishlist(item.productId);
                  return (
                    <article key={`${item.productId}-${item.variant}`} className="cart-item-row">
                      <Link to={`/product/${item.product.slug}`}>
                        <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                      </Link>

                      <div style={{ minWidth: 0 }}>
                        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {item.product.brand}
                        </div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="font-display"
                          style={{ fontSize: '1.45rem', fontWeight: 800, textTransform: 'uppercase', display: 'block', lineHeight: 1.05, marginTop: '2px' }}
                        >
                          {item.product.name}
                        </Link>
                        <div className="text-muted" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                          Option: <span style={{ color: 'var(--text-secondary)' }}>{item.variant}</span> · Unit:{' '}
                          <span className="font-mono">{formatPrice(item.product.price)}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '14px', marginTop: '12px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.productId)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: saved ? 'var(--accent)' : 'var(--text-secondary)' }}
                          >
                            <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
                            {saved ? 'In Wishlist' : 'Save for Later'}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.variant)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--danger)' }}
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>

                      <div className="cart-item-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                        <span className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                          {formatPrice(item.lineTotal)}
                        </span>
                        <div className="qty-stepper qty-stepper-sm">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.qty - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.variant, item.qty + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Order Summary */}
              <aside className="summary-card">
                <h2 className="font-display" style={{ fontSize: '1.6rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                  Order Summary
                </h2>

                <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Promo code (TORQ10)"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    style={{ padding: '9px 12px', fontSize: '0.85rem' }}
                  />
                  <button type="submit" className="btn btn-secondary btn-sm">
                    Apply
                  </button>
                </form>

                {activePromo && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--success-soft)',
                      border: '1px solid rgba(34,197,94,0.3)',
                      fontSize: '0.8rem',
                      marginBottom: '14px',
                      color: 'var(--success)',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Tag size={13} /> {promoCode} applied
                    </span>
                    <button type="button" onClick={removePromoCode} aria-label="Remove promo code">
                      <X size={14} color="var(--success)" />
                    </button>
                  </div>
                )}

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                {cartDiscount > 0 && (
                  <div className="summary-row" style={{ color: 'var(--success)' }}>
                    <span>Discount ({promoCode})</span>
                    <span className="font-mono">-{formatPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Estimated Shipping</span>
                  <span className="font-mono" style={{ color: shippingCost === 0 ? 'var(--success)' : 'var(--text-primary)' }}>
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Est. Tax (6%)</span>
                  <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                    {formatPrice(taxEstimate)}
                  </span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span className="font-mono">{formatPrice(grandTotal)}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg btn-full"
                  style={{ marginTop: '18px' }}
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </button>

                <Link
                  to="/motorcycles"
                  className="btn btn-ghost btn-full btn-sm"
                  style={{ marginTop: '8px' }}
                >
                  Continue Shopping
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginTop: '14px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <ShieldCheck size={14} color="var(--success)" /> Insured checkout · Demo payment flow
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
