import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  ArrowLeftRight,
  Menu,
  X,
  User,
  LogOut,
  Package,
  ChevronRight,
  Zap,
  Sun,
  Moon,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getInitials } from '../utils/format';

const NAV_ITEMS = [
  { to: '/motorcycles', label: 'Motorcycles' },
  { to: '/gear', label: 'Gear & Parts' },
  { to: '/compare', label: 'Compare' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    compareIds,
    setIsSearchOpen,
    setIsCartDrawerOpen,
    user,
    logout,
    addToast,
    theme,
    toggleTheme,
  } = useStore();
  const [showPromo, setShowPromo] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const copyCode = () => {
    navigator.clipboard?.writeText('TORQ10');
    addToast('Promo code TORQ10 copied to clipboard!', 'info');
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand-logo" aria-label="TORQ MOTO Home">
            <span className="brand-mark">
              <Zap size={18} strokeWidth={2.5} fill="currentColor" />
            </span>
            <span className="brand-wordmark">
              TORQ<span>.</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions" style={{ gap: '8px' }}>
            <button
              type="button"
              className="nav-circle-icon"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              title="Search (⌘K)"
            >
              <Search size={17} />
            </button>

            <button
              type="button"
              className="nav-circle-icon"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <Link to="/wishlist" className="nav-circle-icon" aria-label="Wishlist" title="Wishlist">
              <Heart size={17} />
              {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
            </Link>

            <button
              type="button"
              className="nav-circle-icon"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label="Open cart"
              title="Cart"
            >
              <ShoppingBag size={17} />
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
            </button>

            <div className="nav-auth-desktop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {user ? (
                <div className="user-menu-wrap" ref={dropdownRef}>
                  <button
                    type="button"
                    className="user-avatar-btn"
                    onClick={() => setUserMenuOpen((prev) => !prev)}
                  >
                    <span className="user-avatar-circle">{getInitials(user.name)}</span>
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                  {userMenuOpen && (
                    <div className="user-dropdown">
                      <div className="user-dropdown-header">
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</div>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                          {user.email}
                        </div>
                      </div>
                      <button
                        className="user-dropdown-item"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate('/wishlist');
                        }}
                      >
                        <Heart size={15} /> Saved Wishlist ({wishlist.length})
                      </button>
                      <button
                        className="user-dropdown-item"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate('/cart');
                        }}
                      >
                        <Package size={15} /> Garage Cart ({cartCount})
                      </button>
                      <button
                        className="user-dropdown-item"
                        onClick={() => {
                          setUserMenuOpen(false);
                          navigate('/admin');
                        }}
                      >
                        <Zap size={15} /> Admin Console
                      </button>
                      <button
                        className="user-dropdown-item"
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        style={{ color: 'var(--danger)' }}
                      >
                        <LogOut size={15} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="nav-circle-icon" aria-label="Sign in" title="Sign in">
                  <User size={17} />
                </Link>
              )}

              <Link to="/motorcycles" className="nav-pill-cta">
                Order
              </Link>
            </div>

            <button
              type="button"
              className="nav-circle-icon mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMobileOpen(false)} />
          <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="mobile-drawer-header">
              <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
                <span className="brand-mark">
                  <Zap size={16} fill="currentColor" />
                </span>
                <span className="brand-wordmark">
                  TORQ<span>.</span>
                </span>
              </Link>
              <button
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Home <ChevronRight size={18} />
              </NavLink>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label} <ChevronRight size={18} />
                </NavLink>
              ))}
              <NavLink
                to="/wishlist"
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Wishlist ({wishlist.length}) <ChevronRight size={18} />
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Cart ({cartCount}) <ChevronRight size={18} />
              </NavLink>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px', display: 'grid', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-full"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </button>
              {user ? (
                <>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    Signed in as <strong style={{ color: 'var(--text-primary)' }}>{user.name}</strong>
                  </div>
                  <button
                    className="btn btn-secondary btn-full"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-primary btn-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="btn btn-secondary btn-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
