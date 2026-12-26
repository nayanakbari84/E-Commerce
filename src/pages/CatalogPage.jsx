import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BRANDS } from '../data/products';
import ProductCard from '../components/ProductCard';

const MAX_PRICE = 25000;

export default function CatalogPage({ defaultScope = 'all' }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory =
    searchParams.get('category') || (defaultScope === 'gear' ? 'gear' : defaultScope === 'motorcycles' ? 'motorcycles' : 'all');
  const initialQuery = searchParams.get('q') || '';

  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q');
    if (paramCat) setCategory(paramCat);
    else if (defaultScope === 'gear') setCategory('gear');
    else if (defaultScope === 'motorcycles') setCategory('motorcycles');
    if (paramQ !== null) setQuery(paramQ);
  }, [defaultScope, searchParams]);

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
    setSelectedBrands([]);
    setMaxPrice(MAX_PRICE);
    setOnSaleOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (category === 'motorcycles') {
      list = list.filter((p) => p.type === 'motorcycle');
    } else if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      );
    }

    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brand));
    }

    if (maxPrice < MAX_PRICE) {
      list = list.filter((p) => p.price <= maxPrice);
    }

    if (onSaleOnly) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [category, query, selectedBrands, maxPrice, onSaleOnly, sortBy]);

  const pageHeading =
    category === 'gear'
      ? 'Riding Gear & Performance Parts'
      : category === 'sport'
      ? 'Sport & Supersport Fleet'
      : category === 'naked'
      ? 'Electric & Naked Streetfighters'
      : category === 'cruiser'
      ? 'Cruiser Lineup'
      : category === 'scrambler'
      ? 'Scramblers & Heritage'
      : category === 'custom'
      ? 'Custom Builds'
      : category === 'motorcycles'
      ? 'All Motorcycles'
      : 'Complete Showroom Catalog';

  const hasActiveFilters =
    category !== 'all' ||
    query.trim() !== '' ||
    selectedBrands.length > 0 ||
    maxPrice < MAX_PRICE ||
    onSaleOnly;

  const filterContent = (
    <>
      <div className="filter-group">
        <div className="filter-group-title">
          <span>Search</span>
        </div>
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            className="form-input"
            placeholder="Model or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ paddingLeft: '36px' }}
          />
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">
          <span>Max Price</span>
          <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--accent)' }}>
            ${maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={MAX_PRICE}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="range-slider"
          aria-label="Maximum price"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
          <span>$500</span>
          <span>$25,000+</span>
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-group-title">
          <span>Brand</span>
        </div>
        {BRANDS.map((brand) => {
          const count = PRODUCTS.filter((p) => p.brand === brand).length;
          return (
            <label key={brand} className="filter-check-label">
              <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                {brand}
              </span>
              <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                {count}
              </span>
            </label>
          );
        })}
      </div>

      <div className="filter-group">
        <div className="filter-group-title">
          <span>Offers</span>
        </div>
        <label className="filter-check-label">
          <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <input
              type="checkbox"
              checked={onSaleOnly}
              onChange={(e) => setOnSaleOnly(e.target.checked)}
            />
            Special Offers / On Sale
          </span>
        </label>
      </div>

      {hasActiveFilters && (
        <div style={{ paddingTop: '14px' }}>
          <button className="btn btn-secondary btn-sm btn-full" onClick={resetFilters}>
            <RotateCcw size={13} /> Reset All Filters
          </button>
        </div>
      )}
    </>
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>
              {defaultScope === 'gear' ? 'Gear & Parts' : 'Motorcycles'}
            </span>
          </div>
          <span className="section-eyebrow">TORQ Showroom</span>
          <h1 className="section-title">{pageHeading}</h1>
          <div className="category-pills" style={{ marginTop: '24px' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`pill-btn ${category === cat.id ? 'active' : ''}`}
                onClick={() => {
                  setCategory(cat.id);
                  if (cat.id === 'all') setSearchParams({});
                  else setSearchParams({ category: cat.id });
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container catalog-layout">
          {/* Desktop Sidebar Filter */}
          <aside className="filter-panel filter-panel-desktop" aria-label="Product filters">
            {filterContent}
          </aside>

          {/* Product Results */}
          <div>
            <div className="catalog-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm catalog-mobile-filter-btn"
                  onClick={() => setMobileFilterOpen(true)}
                >
                  <SlidersHorizontal size={15} /> Filters
                </button>
                <span className="font-mono text-secondary" style={{ fontSize: '0.84rem' }}>
                  Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'result' : 'results'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label htmlFor="sort-select" className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Sort:
                </label>
                <select
                  id="sort-select"
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ width: 'auto', padding: '8px 12px', fontSize: '0.85rem' }}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="active-filters">
                {category !== 'all' && (
                  <button className="filter-chip" onClick={() => setCategory('all')}>
                    Category: {category} <X size={12} />
                  </button>
                )}
                {query.trim() && (
                  <button className="filter-chip" onClick={() => setQuery('')}>
                    &ldquo;{query}&rdquo; <X size={12} />
                  </button>
                )}
                {selectedBrands.map((b) => (
                  <button key={b} className="filter-chip" onClick={() => toggleBrand(b)}>
                    {b} <X size={12} />
                  </button>
                ))}
                {maxPrice < MAX_PRICE && (
                  <button className="filter-chip" onClick={() => setMaxPrice(MAX_PRICE)}>
                    Under ${maxPrice.toLocaleString()} <X size={12} />
                  </button>
                )}
                {onSaleOnly && (
                  <button className="filter-chip" onClick={() => setOnSaleOnly(false)}>
                    On Sale <X size={12} />
                  </button>
                )}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Search size={28} />
                </div>
                <h2 className="font-display" style={{ fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                  No Matching Models Found
                </h2>
                <p className="text-secondary" style={{ marginBottom: '22px' }}>
                  Try expanding your price range or clearing a few active filters.
                </p>
                <button className="btn btn-primary" onClick={resetFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="product-grid product-grid-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMobileFilterOpen(false)} />
          <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Filter products">
            <div className="mobile-drawer-header">
              <h2 className="font-display" style={{ fontSize: '1.4rem', textTransform: 'uppercase' }}>
                Filters
              </h2>
              <button
                className="icon-btn"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>{filterContent}</div>
            <button
              className="btn btn-primary btn-full"
              onClick={() => setMobileFilterOpen(false)}
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </>
      )}
    </>
  );
}
