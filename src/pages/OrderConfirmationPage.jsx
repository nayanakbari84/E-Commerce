import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowRight, Truck, MapPin, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { getOrderById, fetchOrderById } = useStore();
  const [order, setOrder] = useState(() => getOrderById(orderId));
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    let cancelled = false;
    if (!order) {
      setLoading(true);
      fetchOrderById(orderId).then((found) => {
        if (!cancelled) {
          setOrder(found);
          setLoading(false);
        }
      });
    }
    return () => { cancelled = true; };
  }, [orderId, order, fetchOrderById]);

  if (loading) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading order details...
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1 className="font-display" style={{ fontSize: '2.2rem', textTransform: 'uppercase', marginBottom: '12px' }}>
              Order Not Found
            </h1>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>
              We couldn&apos;t locate order <strong>{orderId}</strong>.
            </p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-sm" style={{ paddingBottom: '88px' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <div className="surface-card" style={{ padding: '40px 32px', textAlign: 'center', marginBottom: '24px', borderColor: 'rgba(34, 197, 94, 0.35)' }}>
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'var(--success-soft)',
              border: '1px solid rgba(34, 197, 94, 0.4)',
              color: 'var(--success)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 20px',
            }}
          >
            <CheckCircle2 size={38} />
          </div>
          <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
            Order Confirmed &amp; Saved
          </span>
          <h1 className="section-title" style={{ marginBottom: '12px' }}>
            Thank You, {order.customer.fullName.split(' ')[0]}!
          </h1>
          <p className="text-secondary" style={{ maxWidth: '520px', margin: '0 auto 22px' }}>
            Your order is saved in our system and a confirmation has been prepared for{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{order.customer.email}</strong>.
          </p>
          <div className="badge badge-dark" style={{ padding: '10px 18px', fontSize: '0.9rem' }}>
            ORDER ID: <strong style={{ color: 'var(--accent)', marginLeft: '6px' }}>{order.id}</strong>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div className="surface-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '8px' }}>
              <Calendar size={14} /> Estimated Arrival
            </div>
            <div style={{ fontWeight: 600 }}>{order.estimatedDelivery}</div>
            <div className="text-muted" style={{ fontSize: '0.82rem', marginTop: '4px' }}>
              {order.delivery.title}
            </div>
          </div>

          <div className="surface-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '8px' }}>
              <MapPin size={14} /> Destination
            </div>
            <div style={{ fontWeight: 500, fontSize: '0.9rem', lineHeight: 1.45 }}>
              {order.customer.address}
            </div>
          </div>

          <div className="surface-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '8px' }}>
              <Truck size={14} /> Status
            </div>
            <span className="badge badge-success">Preparing Inspection</span>
            <div className="text-muted" style={{ fontSize: '0.8rem', marginTop: '6px' }}>
              Payment: {order.paymentMethod.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="surface-card" style={{ marginBottom: '24px' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '16px' }}>
            Items Reserved
          </h2>
          <div style={{ display: 'grid', gap: '14px', marginBottom: '20px' }}>
            {order.items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  paddingBottom: '14px',
                  borderBottom: idx < order.items.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '78px', height: '56px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                    {item.variant} · Qty {item.qty}
                  </div>
                </div>
                <span className="font-mono" style={{ fontWeight: 700 }}>
                  {formatPrice(item.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border-medium)', paddingTop: '14px', maxWidth: '340px', marginLeft: 'auto' }}>
            <div className="summary-row">
              <span>Subtotal</span>
              <span className="font-mono">{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--success)' }}>
                <span>Discount ({order.promoCode})</span>
                <span className="font-mono">-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span className="font-mono">{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span className="font-mono">{formatPrice(order.tax)}</span>
            </div>
            <div className="summary-row total">
              <span>Total Paid</span>
              <span className="font-mono">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="no-print" style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
            <Printer size={16} /> Print Receipt
          </button>
          <Link to="/motorcycles" className="btn btn-primary">
            Continue Exploring <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
