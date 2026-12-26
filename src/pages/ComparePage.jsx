import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, X, ShoppingBag, Trophy } from 'lucide-react';
import { MOTORCYCLES, getProductById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

const COMPARE_ROWS = [
  { key: 'price', label: 'Price', format: (b) => formatPrice(b.price), winner: 'min', getVal: (b) => b.price },
  { key: 'brand', label: 'Brand', format: (b) => b.brand },
  { key: 'category', label: 'Category', format: (b) => b.category.toUpperCase() },
  { key: 'hp', label: 'Horsepower', format: (b) => `${b.numericSpecs.hp} HP`, winner: 'max', getVal: (b) => b.numericSpecs.hp },
  { key: 'torque', label: 'Peak Torque', format: (b) => `${b.numericSpecs.torque} lb-ft`, winner: 'max', getVal: (b) => b.numericSpecs.torque },
  { key: 'weight', label: 'Weight', format: (b) => `${b.numericSpecs.weight} kg`, winner: 'min', getVal: (b) => b.numericSpecs.weight },
  { key: 'zeroToSixty', label: '0–60 MPH', format: (b) => `${b.numericSpecs.zeroToSixty} s`, winner: 'min', getVal: (b) => b.numericSpecs.zeroToSixty },
  { key: 'cc', label: 'Displacement', format: (b) => (b.numericSpecs.cc === 0 ? 'Electric' : `${b.numericSpecs.cc} cc`) },
  { key: 'seatHeight', label: 'Seat Height', format: (b) => `${b.numericSpecs.seatHeight} mm` },
  { key: 'transmission', label: 'Transmission', format: (b) => b.specs.Transmission },
  { key: 'brakes', label: 'Brakes', format: (b) => b.specs.Brakes },
  { key: 'suspension', label: 'Suspension', format: (b) => b.specs.Suspension },
  { key: 'rating', label: 'Rider Rating', format: (b) => `${b.rating} / 5 (${b.reviewCount})`, winner: 'max', getVal: (b) => b.rating },
];

export default function ComparePage() {
  const { compareIds, setCompareAt, addToCart } = useStore();
  const [diffOnly, setDiffOnly] = useState(false);

  const selectedBikes = compareIds.map(getProductById).filter(Boolean);
  const slots = [0, 1, 2];

  const getWinnerId = (row) => {
    if (!row.winner || selectedBikes.length < 2) return null;
    const values = selectedBikes.map((b) => ({ id: b.id, val: row.getVal(b) }));
    const bestVal =
      row.winner === 'max'
        ? Math.max(...values.map((v) => v.val))
        : Math.min(...values.map((v) => v.val));
    const winners = values.filter((v) => v.val === bestVal);
    return winners.length === 1 ? winners[0].id : null;
  };

  const visibleRows = COMPARE_ROWS.filter((row) => {
    if (!diffOnly || selectedBikes.length < 2) return true;
    const formatted = selectedBikes.map((b) => row.format(b));
    return new Set(formatted).size > 1;
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>Compare Motorcycles</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-eyebrow">Side-by-Side Telemetry</span>
              <h1 className="section-title">Compare Motorcycles</h1>
              <p className="section-subtitle">
                Pick up to three machines to inspect horsepower, torque, weight, and value side by
                side.
              </p>
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={diffOnly}
                onChange={(e) => setDiffOnly(e.target.checked)}
                style={{ accentColor: 'var(--accent)', width: '16px', height: '16px' }}
              />
              Show differences only
            </label>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          <div className="compare-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="compare-label-col" style={{ textAlign: 'left', verticalAlign: 'middle' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                      <ArrowLeftRight size={16} /> Models
                    </div>
                  </th>
                  {slots.map((slotIdx) => {
                    const bike = selectedBikes[slotIdx];
                    return (
                      <th key={slotIdx} style={{ textAlign: 'left' }}>
                        <div style={{ display: 'grid', gap: '12px' }}>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <select
                              className="form-select"
                              aria-label={`Select motorcycle ${slotIdx + 1}`}
                              value={bike?.id || ''}
                              onChange={(e) => setCompareAt(slotIdx, e.target.value)}
                              style={{ padding: '8px 10px', fontSize: '0.84rem' }}
                            >
                              <option value="">+ Choose motorcycle</option>
                              {MOTORCYCLES.map((m) => (
                                <option
                                  key={m.id}
                                  value={m.id}
                                  disabled={compareIds.includes(m.id) && bike?.id !== m.id}
                                >
                                  {m.name} ({formatPrice(m.price)})
                                </option>
                              ))}
                            </select>
                            {bike && (
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => setCompareAt(slotIdx, '')}
                                aria-label={`Remove ${bike.name}`}
                                style={{ width: '34px', height: '34px', flexShrink: 0 }}
                              >
                                <X size={16} />
                              </button>
                            )}
                          </div>

                          {bike ? (
                            <>
                              <Link to={`/product/${bike.slug}`}>
                                <img
                                  src={bike.image}
                                  alt={bike.name}
                                  style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: '8px' }}
                                />
                              </Link>
                              <div>
                                <div className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, textTransform: 'uppercase' }}>
                                  <Link to={`/product/${bike.slug}`}>{bike.name}</Link>
                                </div>
                                <div className="font-mono" style={{ color: 'var(--accent)', fontWeight: 700, marginTop: '2px' }}>
                                  {formatPrice(bike.price)}
                                </div>
                              </div>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm btn-full"
                                onClick={() => addToCart(bike.id, 1, bike.variants?.[0]?.label, true)}
                              >
                                <ShoppingBag size={14} /> Add to Cart
                              </button>
                            </>
                          ) : (
                            <div
                              style={{
                                aspectRatio: '16/10',
                                border: '1px dashed var(--border-medium)',
                                borderRadius: '8px',
                                display: 'grid',
                                placeItems: 'center',
                                color: 'var(--text-muted)',
                                fontSize: '0.84rem',
                              }}
                            >
                              Select a bike above
                            </div>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody>
                {visibleRows.map((row) => {
                  const winnerId = getWinnerId(row);
                  return (
                    <tr key={row.key}>
                      <td className="compare-label-col">{row.label}</td>
                      {slots.map((slotIdx) => {
                        const bike = selectedBikes[slotIdx];
                        const isWinner = bike && winnerId === bike.id;
                        return (
                          <td
                            key={slotIdx}
                            className={`font-mono ${isWinner ? 'compare-winner' : ''}`}
                            style={{ fontSize: '0.86rem' }}
                          >
                            {bike ? (
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                {row.format(bike)}
                                {isWinner && <Trophy size={13} color="var(--success)" />}
                              </span>
                            ) : (
                              <span className="text-muted">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '14px' }}>
            <Trophy size={12} color="var(--success)" style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }} />
            Highlighted green metrics indicate the class-leading figure among the selected models.
          </p>
        </div>
      </section>
    </>
  );
}
