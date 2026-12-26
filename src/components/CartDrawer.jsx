import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export default function CartDrawer() {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cartItems,
    cartCount,
    cartSubtotal,
    cartDiscount,
    updateCartQty,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const estimatedTotal = Math.max(0, cartSubtotal - cartDiscount);

  return (
    <>
      <div
        className="drawer-backdrop"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="var(--accent)" />
            <h2 className="font-display" style={{ fontSize: '1.45rem', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Your Garage ({cartCount})
            </h2>
          </div>
          <button
            className="icon-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close cart drawer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 16px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={42} style={{ opacity: 0.35, margin: '0 auto 14px' }} />
              <p style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '6px' }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: '0.88rem', marginBottom: '20px' }}>
                Explore our motorcycles, carbon exhausts, and armored riding gear.
              </p>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/motorcycles');
                }}
              >
                Browse Fleet
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="cart-drawer-item">
                <Link
                  to={`/product/${item.product.slug}`}
                  onClick={() => setIsCartDrawerOpen(false)}
                >
                  <img src={item.product.image} alt={item.product.name} />
                </Link>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={() => setIsCartDrawerOpen(false)}
                      style={{ fontWeight: 600, fontSize: '0.92rem', lineHeight: 1.25 }}
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.productId, item.variant)}
                      aria-label={`Remove ${item.product.name}`}
                      style={{ color: 'var(--text-muted)', display: 'flex' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.76rem', margin: '3px 0 10px' }}>
                    {item.variant}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="qty-stepper qty-stepper-sm">
                      <button
                        onClick={() => updateCartQty(item.productId, item.variant, item.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateCartQty(item.productId, item.variant, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="font-mono" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {formatPrice(item.lineTotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-row" style={{ paddingTop: 0 }}>
              <span>Subtotal</span>
              <span className="font-mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            {cartDiscount > 0 && (
              <div className="summary-row" style={{ color: 'var(--success)' }}>
                <span>Promo Discount</span>
                <span className="font-mono">-{formatPrice(cartDiscount)}</span>
              </div>
            )}
            <div className="summary-row total" style={{ paddingBottom: '16px' }}>
              <span>Estimated Total</span>
              <span className="font-mono">{formatPrice(estimatedTotal)}</span>
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <button
                className="btn btn-primary btn-full"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/checkout');
                }}
              >
                Checkout <ArrowRight size={16} />
              </button>
              <button
                className="btn btn-secondary btn-full btn-sm"
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/cart');
                }}
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
