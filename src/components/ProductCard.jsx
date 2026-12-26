import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, ArrowLeftRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare } = useStore();
  const saved = isInWishlist(product.id);
  const comparing = isInCompare(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const specLine = product.highlights
    ? product.highlights
        .slice(0, 3)
        .map((h) => h.value)
        .join(' · ')
    : product.brand;

  return (
    <article className="concept-card">
      <div className="concept-card-media">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        {discount > 0 && (
          <span className="concept-card-tag">-{discount}%</span>
        )}

        <div className="concept-card-actions">
          <button
            className={`card-circle-btn ${saved ? 'active' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            title={saved ? 'Saved' : 'Save'}
          >
            <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
          </button>
          {product.type === 'motorcycle' && (
            <button
              className={`card-circle-btn ${comparing ? 'active' : ''}`}
              onClick={() => toggleCompare(product.id)}
              aria-label={comparing ? 'Remove from compare' : 'Compare'}
              title={comparing ? 'In comparison' : 'Compare'}
            >
              <ArrowLeftRight size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="concept-card-body">
        <div className="concept-card-top">
          <span className="concept-card-brand">{product.brand}</span>
          <span className="concept-card-specs font-mono">{specLine}</span>
        </div>

        <Link to={`/product/${product.slug}`} className="concept-card-title">
          {product.name}
        </Link>

        <div className="concept-card-footer">
          <div className="price-block">
            <span className="price-current">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <button
            type="button"
            className="concept-add-btn"
            onClick={() => addToCart(product.id, 1, product.variants?.[0]?.label, true)}
          >
            <Plus size={14} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
