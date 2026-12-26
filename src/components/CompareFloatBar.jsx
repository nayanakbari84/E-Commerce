import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeftRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';

export default function CompareFloatBar() {
  const { compareIds, toggleCompare } = useStore();
  const { pathname } = useLocation();

  if (compareIds.length === 0 || pathname === '/compare' || pathname === '/checkout') {
    return null;
  }

  return (
    <div className="compare-float-bar no-print" role="region" aria-label="Comparison bar">
      <div className="compare-float-chips" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ArrowLeftRight size={16} color="var(--accent)" />
        <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
          {compareIds.length}/3
        </span>
      </div>
      <div className="compare-float-chips" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {compareIds.map((id) => {
          const bike = getProductById(id);
          if (!bike) return null;
          return (
            <div
              key={id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255,255,255,0.06)',
                padding: '4px 8px',
                borderRadius: '999px',
                fontSize: '0.76rem',
              }}
            >
              <span className="compare-chip-name">
                {bike.name}
              </span>
              <button
                onClick={() => toggleCompare(id)}
                aria-label={`Remove ${bike.name}`}
                style={{ color: 'var(--text-muted)', display: 'flex' }}
              >
                <X size={12} />
              </button>
            </div>
          );
        })}
      </div>
      <Link to="/compare" className="btn btn-primary btn-sm compare-float-cta" style={{ borderRadius: '999px' }}>
        Compare
      </Link>
    </div>
  );
}
