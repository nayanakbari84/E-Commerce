import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setIsSearchOpen(false);
      navigate(`/motorcycles?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div
      className="search-modal-backdrop"
      onClick={() => setIsSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="search-modal-input-row">
          <Search size={20} color="var(--accent)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search motorcycles, brands, helmets, exhausts..."
            className="search-modal-input"
          />
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </form>

        <div className="search-modal-results">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 12px 10px',
              fontSize: '0.72rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>{query ? `${results.length} matching results` : 'Popular Fleet & Gear'}</span>
            {query && (
              <button
                onClick={handleSubmit}
                style={{ color: 'var(--accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                View all <ArrowRight size={12} />
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No motorcycles or gear found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.slug}`}
                className="search-result-row"
                onClick={() => setIsSearchOpen(false)}
              >
                <img src={item.image} alt={item.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    {item.brand} · {item.category}
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</div>
                </div>
                <span className="font-mono" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                  {formatPrice(item.price)}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
