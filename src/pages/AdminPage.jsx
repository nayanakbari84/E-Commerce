import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, ChevronDown, ChevronUp, Trash2, Lock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';
import RatingStars from '../components/RatingStars';

const STATUS_OPTIONS = [
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'inspecting', label: '62-Pt Inspection' },
  { value: 'dispatched', label: 'Dispatched' },
  { value: 'delivered', label: 'Delivered' },
];

export default function AdminPage() {
  const { user, authLoading, addToast } = useStore();
  const [tab, setTab] = useState('orders');
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const [ordRes, inqRes, revRes, profRes] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('contact_inquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('product_reviews').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
    ]);

    if (!ordRes.error && ordRes.data) setOrders(ordRes.data);
    if (!inqRes.error && inqRes.data) setInquiries(inqRes.data);
    if (!revRes.error && revRes.data) setReviews(revRes.data);
    if (!profRes.error && profRes.data) setProfiles(profRes.data);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) loadData();
    else setLoading(false);
  }, [user, loadData]);

  const handleStatusChange = async (orderId, nextStatus) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: nextStatus })
      .eq('id', orderId);

    if (error) {
      addToast(`Failed to update status: ${error.message}`, 'danger');
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    addToast(`Order ${orderId} marked as ${nextStatus}`, 'success');
  };

  const handleDeleteReview = async (reviewId) => {
    const { error } = await supabase.from('product_reviews').delete().eq('id', reviewId);
    if (error) {
      addToast('Failed to remove review', 'danger');
      return;
    }
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    addToast('Review removed', 'info');
  };

  if (authLoading) {
    return (
      <section className="section">
        <div className="container text-muted" style={{ textAlign: 'center' }}>
          Checking session...
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '520px' }}>
          <div className="empty-state">
            <div className="empty-state-icon">
              <Lock size={26} />
            </div>
            <h1 className="font-display" style={{ fontSize: '2.1rem', textTransform: 'uppercase', marginBottom: '10px' }}>
              Sign In Required
            </h1>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>
              Sign in with your TORQ account to view live Supabase orders, inquiries, reviews, and
              rider profiles.
            </p>
            <Link to="/login" className="btn btn-primary" style={{ borderRadius: '999px' }}>
              Sign In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-eyebrow">Live Supabase Console</span>
              <h1 className="section-title">Operations</h1>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ borderRadius: '999px' }}
              onClick={loadData}
              disabled={loading}
            >
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              {loading ? 'Syncing...' : 'Refresh'}
            </button>
          </div>

          <div className="admin-metrics-strip">
            <div className="admin-metric-cell">
              <span className="admin-metric-lbl">Total Revenue</span>
              <span className="admin-metric-val font-mono">{formatPrice(totalRevenue)}</span>
            </div>
            <div className="admin-metric-cell">
              <span className="admin-metric-lbl">Orders</span>
              <span className="admin-metric-val font-mono">{orders.length}</span>
            </div>
            <div className="admin-metric-cell">
              <span className="admin-metric-lbl">Inquiries</span>
              <span className="admin-metric-val font-mono">{inquiries.length}</span>
            </div>
            <div className="admin-metric-cell">
              <span className="admin-metric-lbl">Riders</span>
              <span className="admin-metric-val font-mono">{profiles.length}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          <div className="category-pills" style={{ marginBottom: '24px' }}>
            {[
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
              { id: 'reviews', label: `Reviews (${reviews.length})` },
              { id: 'riders', label: `Riders (${profiles.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`pill-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* ORDERS TAB */}
          {tab === 'orders' && (
            orders.length === 0 ? (
              <div className="empty-state">
                <p className="text-secondary">No orders placed yet.</p>
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((ord) => {
                      const isExpanded = expandedOrderId === ord.id;
                      const items = Array.isArray(ord.items) ? ord.items : [];
                      return (
                        <React.Fragment key={ord.id}>
                          <tr>
                            <td className="font-mono" style={{ fontWeight: 700 }}>
                              <div>{ord.id}</div>
                              <div className="text-muted" style={{ fontSize: '0.72rem', fontWeight: 400 }}>
                                {new Date(ord.created_at).toLocaleDateString()}
                              </div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 600 }}>{ord.full_name}</div>
                              <div className="text-muted" style={{ fontSize: '0.78rem' }}>{ord.email}</div>
                            </td>
                            <td className="text-secondary" style={{ fontSize: '0.86rem' }}>
                              {items.map((i) => `${i.name} ×${i.qty}`).join(', ')}
                            </td>
                            <td className="font-mono" style={{ fontWeight: 700 }}>
                              {formatPrice(Number(ord.total))}
                            </td>
                            <td>
                              <select
                                className="form-select"
                                value={ord.status}
                                onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                                aria-label={`Status for order ${ord.id}`}
                                style={{ padding: '6px 10px', fontSize: '0.8rem', minWidth: '148px' }}
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                                aria-label="Toggle order details"
                              >
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </button>
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr className="admin-detail-row">
                              <td colSpan={6}>
                                <div className="admin-detail-grid">
                                  <div>
                                    <div className="text-muted" style={{ fontSize: '0.72rem', textTransform: 'uppercase' }}>Shipping &amp; Contact</div>
                                    <div style={{ fontSize: '0.88rem', marginTop: '4px' }}>{ord.address}</div>
                                    <div className="text-secondary" style={{ fontSize: '0.82rem', marginTop: '2px' }}>{ord.phone}</div>
                                    {ord.notes && (
                                      <div className="text-muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                                        Note: {ord.notes}
                                      </div>
                                    )}
                                  </div>
                                  <div>
                                    <div className="text-muted" style={{ fontSize: '0.72rem', textTransform: 'uppercase' }}>Fulfillment</div>
                                    <div style={{ fontSize: '0.88rem', marginTop: '4px' }}>{ord.delivery_title}</div>
                                    <div className="text-secondary" style={{ fontSize: '0.82rem' }}>
                                      ETA: {ord.estimated_delivery} · {ord.payment_method.toUpperCase()}
                                    </div>
                                    {ord.promo_code && (
                                      <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '2px' }}>
                                        Promo: {ord.promo_code} (-{formatPrice(Number(ord.discount))})
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          )}

          {/* INQUIRIES TAB */}
          {tab === 'inquiries' && (
            inquiries.length === 0 ? (
              <div className="empty-state">
                <p className="text-secondary">No contact or test-ride inquiries yet.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {inquiries.map((inq) => (
                  <article key={inq.id} className="surface-card" style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <strong>{inq.name}</strong>{' '}
                        <span className="text-muted" style={{ fontSize: '0.84rem' }}>({inq.email})</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="badge badge-dark">{inq.subject}</span>
                        <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                          {new Date(inq.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-secondary" style={{ fontSize: '0.9rem' }}>{inq.message}</p>
                  </article>
                ))}
              </div>
            )
          )}

          {/* REVIEWS TAB */}
          {tab === 'reviews' && (
            reviews.length === 0 ? (
              <div className="empty-state">
                <p className="text-secondary">No customer-submitted reviews in Supabase yet.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {reviews.map((rev) => {
                  const prod = getProductById(rev.product_id);
                  return (
                    <article key={rev.id} className="surface-card" style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'flex-start' }}>
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>
                            {prod?.name || rev.product_id}
                          </span>
                          <RatingStars rating={rev.rating} size={13} />
                          <span className="font-mono text-muted" style={{ fontSize: '0.72rem' }}>
                            {new Date(rev.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <div style={{ fontWeight: 600 }}>{rev.title}</div>
                        <p className="text-secondary" style={{ fontSize: '0.88rem' }}>{rev.comment}</p>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>— {rev.author}</div>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleDeleteReview(rev.id)}
                        aria-label="Delete review"
                        style={{ color: 'var(--danger)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </article>
                  );
                })}
              </div>
            )
          )}

          {/* RIDERS TAB */}
          {tab === 'riders' && (
            profiles.length === 0 ? (
              <div className="empty-state">
                <p className="text-secondary">No registered rider profiles yet.</p>
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profiles.map((p) => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: 600 }}>{p.full_name || 'Rider'}</td>
                        <td className="text-secondary">{p.email}</td>
                        <td className="font-mono text-muted" style={{ fontSize: '0.8rem' }}>
                          {new Date(p.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}
