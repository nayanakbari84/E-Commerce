import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Truck, CreditCard, ShieldCheck, ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_OPTIONS } from '../data/content';
import { formatPrice, generateOrderId, formatEstimatedDelivery } from '../utils/format';

export default function CheckoutPage() {
  const { cartItems, cartSubtotal, cartDiscount, promoCode, user, placeOrder } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    notes: '',
    deliveryId: 'standard',
    paymentMethod: 'card',
    cardName: user?.name || '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === form.deliveryId) || DELIVERY_OPTIONS[0];
  const shippingCost =
    selectedDelivery.price === 0 || (selectedDelivery.freeOver > 0 && cartSubtotal >= selectedDelivery.freeOver)
      ? 0
      : selectedDelivery.price;
  const taxEstimate = Math.round((cartSubtotal - cartDiscount) * 0.06);
  const grandTotal = Math.max(0, cartSubtotal - cartDiscount + shippingCost + taxEstimate);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) next.email = 'Valid email is required.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (form.deliveryId !== 'pickup') {
      if (!form.address.trim()) next.address = 'Street address is required.';
      if (!form.city.trim()) next.city = 'City is required.';
      if (!form.state.trim()) next.state = 'State / Region is required.';
      if (!form.postalCode.trim()) next.postalCode = 'Postal code is required.';
    }
    if (form.paymentMethod === 'card') {
      if (form.cardNumber.replace(/\s/g, '').length < 12) next.cardNumber = 'Enter a demo card number (12+ digits).';
      if (!form.cardExpiry.trim()) next.cardExpiry = 'Expiry is required.';
      if (form.cardCvc.trim().length < 3) next.cardCvc = 'CVC is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const orderId = generateOrderId();
    const orderData = {
      id: orderId,
      createdAt: new Date().toISOString(),
      estimatedDelivery: formatEstimatedDelivery(selectedDelivery.days),
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.deliveryId === 'pickup' ? 'TORQ Flagship Showroom Pickup' : `${form.address}, ${form.city}, ${form.state} ${form.postalCode}, ${form.country}`,
        notes: form.notes.trim(),
      },
      delivery: selectedDelivery,
      paymentMethod: form.paymentMethod,
      items: cartItems.map((i) => ({
        id: i.productId,
        name: i.product.name,
        brand: i.product.brand,
        image: i.product.image,
        variant: i.variant,
        qty: i.qty,
        price: i.product.price,
        lineTotal: i.lineTotal,
      })),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      promoCode,
      shipping: shippingCost,
      tax: taxEstimate,
      total: grandTotal,
    };

    const ok = await placeOrder(orderData);
    setSubmitting(false);
    if (ok) {
      navigate(`/order-confirmation/${orderId}`);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">
              <ShoppingBag size={30} />
            </div>
            <h1 className="font-display" style={{ fontSize: '2.2rem', textTransform: 'uppercase', marginBottom: '10px' }}>
              Nothing to Check Out
            </h1>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>
              Your cart is empty. Add a motorcycle or gear item before proceeding to checkout.
            </p>
            <Link to="/motorcycles" className="btn btn-primary">
              Browse Showroom
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/cart">Cart</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>Checkout</span>
          </div>
          <h1 className="section-title">Secure Checkout</h1>
          <div className="checkout-steps" style={{ marginTop: '20px', marginBottom: 0 }}>
            <span className="checkout-step done">
              <span className="checkout-step-num"><Check size={14} /></span> Cart Review
            </span>
            <span className="text-muted">→</span>
            <span className="checkout-step active">
              <span className="checkout-step-num">2</span> Delivery &amp; Payment
            </span>
            <span className="text-muted">→</span>
            <span className="checkout-step">
              <span className="checkout-step-num">3</span> Confirmation
            </span>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          <form onSubmit={handleSubmit} className="two-col-layout" noValidate>
            <div style={{ display: 'grid', gap: '24px' }}>
              {/* Customer Information */}
              <div className="surface-card" style={{ display: 'grid', gap: '16px' }}>
                <h2 className="font-display" style={{ fontSize: '1.55rem', textTransform: 'uppercase' }}>
                  1. Customer Information
                </h2>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="ck-name">Full Name *</label>
                    <input
                      id="ck-name"
                      type="text"
                      className={`form-input ${errors.fullName ? 'error' : ''}`}
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Jordan Blake"
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ck-email">Email Address *</label>
                    <input
                      id="ck-email"
                      type="email"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="jordan@example.com"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ck-phone">Phone Number *</label>
                  <input
                    id="ck-phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'error' : ''}`}
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 (512) 555-0199"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              {/* Delivery Method & Address */}
              <div className="surface-card" style={{ display: 'grid', gap: '16px' }}>
                <h2 className="font-display" style={{ fontSize: '1.55rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Truck size={20} color="var(--accent)" /> 2. Delivery Method
                </h2>

                <div style={{ display: 'grid', gap: '10px' }}>
                  {DELIVERY_OPTIONS.map((opt) => {
                    const isFree = opt.price === 0 || (opt.freeOver > 0 && cartSubtotal >= opt.freeOver);
                    return (
                      <label
                        key={opt.id}
                        className={`radio-card ${form.deliveryId === opt.id ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="delivery"
                          checked={form.deliveryId === opt.id}
                          onChange={() => updateField('deliveryId', opt.id)}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                            <strong style={{ fontSize: '0.94rem' }}>{opt.title}</strong>
                            <span className="font-mono" style={{ fontWeight: 700, color: isFree ? 'var(--success)' : 'var(--text-primary)' }}>
                              {isFree ? 'FREE' : formatPrice(opt.price)}
                            </span>
                          </div>
                          <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '3px' }}>
                            {opt.desc}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {form.deliveryId !== 'pickup' && (
                  <>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ck-address">Street Address *</label>
                      <input
                        id="ck-address"
                        type="text"
                        className={`form-input ${errors.address ? 'error' : ''}`}
                        value={form.address}
                        onChange={(e) => updateField('address', e.target.value)}
                        placeholder="742 Evergreen Terrace, Apt 4B"
                      />
                      {errors.address && <span className="form-error">{errors.address}</span>}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-city">City *</label>
                        <input
                          id="ck-city"
                          type="text"
                          className={`form-input ${errors.city ? 'error' : ''}`}
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          placeholder="Austin"
                        />
                        {errors.city && <span className="form-error">{errors.city}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-state">State / Province *</label>
                        <input
                          id="ck-state"
                          type="text"
                          className={`form-input ${errors.state ? 'error' : ''}`}
                          value={form.state}
                          onChange={(e) => updateField('state', e.target.value)}
                          placeholder="TX"
                        />
                        {errors.state && <span className="form-error">{errors.state}</span>}
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-zip">Postal Code *</label>
                        <input
                          id="ck-zip"
                          type="text"
                          className={`form-input ${errors.postalCode ? 'error' : ''}`}
                          value={form.postalCode}
                          onChange={(e) => updateField('postalCode', e.target.value)}
                          placeholder="78701"
                        />
                        {errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-country">Country</label>
                        <select
                          id="ck-country"
                          className="form-select"
                          value={form.country}
                          onChange={(e) => updateField('country', e.target.value)}
                        >
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                          <option>Australia</option>
                          <option>Germany</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="ck-notes">Delivery Notes (Optional)</label>
                  <input
                    id="ck-notes"
                    type="text"
                    className="form-input"
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Gate code, preferred drop-off window, etc."
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="surface-card" style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <h2 className="font-display" style={{ fontSize: '1.55rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CreditCard size={20} color="var(--accent)" /> 3. Payment Method
                  </h2>
                  <span className="badge badge-warning">Demo Mode — Do Not Use Real Cards</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px' }}>
                  {[
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'financing', label: '0% APR Financing' },
                    { id: 'wire', label: 'Bank Wire / Showroom' },
                  ].map((pm) => (
                    <label
                      key={pm.id}
                      className={`radio-card ${form.paymentMethod === pm.id ? 'selected' : ''}`}
                      style={{ padding: '12px 14px' }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={form.paymentMethod === pm.id}
                        onChange={() => updateField('paymentMethod', pm.id)}
                      />
                      <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{pm.label}</span>
                    </label>
                  ))}
                </div>

                {form.paymentMethod === 'card' && (
                  <div style={{ display: 'grid', gap: '14px', paddingTop: '6px' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ck-card-name">Name on Card</label>
                      <input
                        id="ck-card-name"
                        type="text"
                        className="form-input"
                        value={form.cardName}
                        onChange={(e) => updateField('cardName', e.target.value)}
                        placeholder="Jordan Blake"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ck-card-num">Demo Card Number *</label>
                      <input
                        id="ck-card-num"
                        type="text"
                        className={`form-input font-mono ${errors.cardNumber ? 'error' : ''}`}
                        value={form.cardNumber}
                        onChange={(e) => updateField('cardNumber', e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        maxLength={19}
                      />
                      {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-exp">Expiry (MM/YY) *</label>
                        <input
                          id="ck-exp"
                          type="text"
                          className={`form-input font-mono ${errors.cardExpiry ? 'error' : ''}`}
                          value={form.cardExpiry}
                          onChange={(e) => updateField('cardExpiry', e.target.value)}
                          placeholder="08/29"
                          maxLength={5}
                        />
                        {errors.cardExpiry && <span className="form-error">{errors.cardExpiry}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="ck-cvc">CVC *</label>
                        <input
                          id="ck-cvc"
                          type="text"
                          className={`form-input font-mono ${errors.cardCvc ? 'error' : ''}`}
                          value={form.cardCvc}
                          onChange={(e) => updateField('cardCvc', e.target.value)}
                          placeholder="123"
                          maxLength={4}
                        />
                        {errors.cardCvc && <span className="form-error">{errors.cardCvc}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'financing' && (
                  <p className="text-secondary" style={{ fontSize: '0.88rem', background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '8px' }}>
                    Reserve today with no payment charged now. Estimated monthly plan:{' '}
                    <strong className="font-mono" style={{ color: 'var(--text-primary)' }}>
                      {formatPrice(Math.round(grandTotal / 48))}/mo
                    </strong>{' '}
                    for 48 months at 0% APR (sample estimate).
                  </p>
                )}

                {form.paymentMethod === 'wire' && (
                  <p className="text-secondary" style={{ fontSize: '0.88rem', background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '8px' }}>
                    Our concierge team will email wire instructions or reserve your machine for
                    in-person payment upon pickup.
                  </p>
                )}
              </div>
            </div>

            {/* Sticky Summary Sidebar */}
            <aside className="summary-card">
              <h2 className="font-display" style={{ fontSize: '1.55rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                Order Summary
              </h2>

              <div style={{ display: 'grid', gap: '12px', maxHeight: '280px', overflowY: 'auto', paddingRight: '4px', marginBottom: '16px' }}>
                {cartItems.map((item) => (
                  <div key={`${item.productId}-${item.variant}`} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{ width: '58px', height: '44px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.product.name}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                        {item.variant} × {item.qty}
                      </div>
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                      {formatPrice(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{formatPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="summary-row" style={{ color: 'var(--success)' }}>
                    <span>Promo ({promoCode})</span>
                    <span className="font-mono">-{formatPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="font-mono" style={{ color: shippingCost === 0 ? 'var(--success)' : 'var(--text-primary)' }}>
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Est. Tax (6%)</span>
                  <span className="font-mono" style={{ color: 'var(--text-primary)' }}>{formatPrice(taxEstimate)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Due</span>
                  <span className="font-mono">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary btn-lg btn-full"
                style={{ marginTop: '18px' }}
              >
                <Lock size={16} />
                {submitting ? 'Confirming Order...' : `Place Order · ${formatPrice(grandTotal)}`}
                {!submitting && <ArrowRight size={16} />}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '14px', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={14} color="var(--success)" /> Demo checkout — no real charge is made
              </div>
            </aside>
          </form>
        </div>
      </section>
    </>
  );
}
