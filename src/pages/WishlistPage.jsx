import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist, addToCart, addToast } = useStore();
  const savedProducts = wishlist.map(getProductById).filter(Boolean);

  const handleMoveAllToCart = () => {
    savedProducts.forEach((p) => {
      addToCart(p.id, 1, p.variants?.[0]?.label, false);
    });
    addToast(`Added ${savedProducts.length} saved items to your cart`, 'success');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)' }}>Wishlist</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span className="section-eyebrow">Saved Builds</span>
              <h1 className="section-title">Your Wishlist ({savedProducts.length})</h1>
            </div>
            {savedProducts.length > 0 && (
              <button className="btn btn-primary btn-sm" onClick={handleMoveAllToCart}>
                <ShoppingBag size={15} /> Add All to Cart
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '88px' }}>
        <div className="container">
          {savedProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Heart size={30} />
              </div>
              <h2 className="font-display" style={{ fontSize: '2rem', textTransform: 'uppercase', marginBottom: '10px' }}>
                No Saved Items Yet
              </h2>
              <p className="text-secondary" style={{ maxWidth: '420px', margin: '0 auto 24px' }}>
                Tap the heart icon on any motorcycle or riding gear item to save it here for later.
              </p>
              <Link to="/motorcycles" className="btn btn-primary">
                Explore Showroom
              </Link>
            </div>
          ) : (
            <div className="product-grid product-grid-3">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
