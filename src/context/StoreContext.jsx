import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getProductById } from '../data/products';
import { PROMO_CODES } from '../data/content';
import { supabase } from '../lib/supabase';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'torq_cart_v1',
  wishlist: 'torq_wishlist_v1',
  compare: 'torq_compare_v1',
  promo: 'torq_promo_v1',
  orders: 'torq_orders_v1',
  theme: 'torq_theme_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function mapSupabaseUser(sbUser) {
  if (!sbUser) return null;
  const email = sbUser.email || '';
  const metaName = sbUser.user_metadata?.full_name;
  const fallbackName = email
    .split('@')[0]
    .replace(/[._-]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    id: sbUser.id,
    email,
    name: metaName || fallbackName || 'Rider',
  };
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [compareIds, setCompareIds] = useState(() => readStorage(STORAGE_KEYS.compare, ['bike-1', 'bike-2']));
  const [promoCode, setPromoCode] = useState(() => readStorage(STORAGE_KEYS.promo, null));
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));
  const [dbReviews, setDbReviews] = useState({});
  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.theme, 'light'));

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds)); }, [compareIds]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode)); }, [promoCode]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); }, [orders]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Initialize Supabase Auth session & listener
  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      setUser(mapSupabaseUser(session?.user));
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(mapSupabaseUser(session?.user));
      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load saved cart & wishlist from Supabase when user signs in
  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    supabase
      .from('user_saved_state')
      .select('cart, wishlist')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled || !data) return;
        if (Array.isArray(data.cart) && data.cart.length > 0) setCart(data.cart);
        if (Array.isArray(data.wishlist) && data.wishlist.length > 0) setWishlist(data.wishlist);
      });
    return () => { cancelled = true; };
  }, [user?.id]);

  // Persist cart & wishlist to Supabase for signed-in users
  useEffect(() => {
    if (!user?.id) return;
    const timer = setTimeout(() => {
      supabase
        .from('user_saved_state')
        .upsert(
          {
            user_id: user.id,
            cart,
            wishlist,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        )
        .then(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [user?.id, cart, wishlist]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Cart Actions
  const addToCart = useCallback(
    (productId, qty = 1, variant = null, openDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;
      const chosenVariant = variant || product.variants?.[0]?.label || 'Standard';

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.variant === chosenVariant
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { productId, variant: chosenVariant, qty }];
      });

      addToast(`Added ${product.name} to your cart`, 'success');
      if (openDrawer) setIsCartDrawerOpen(true);
    },
    [addToast]
  );

  const updateCartQty = useCallback((productId, variant, qty) => {
    if (qty <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.variant === variant))
      );
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant ? { ...item, qty } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId, variant) => {
      const product = getProductById(productId);
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.variant === variant))
      );
      if (product) addToast(`Removed ${product.name} from cart`, 'info');
    },
    [addToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const cartItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return { ...item, product, lineTotal: product.price * item.qty };
    })
    .filter(Boolean);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const activePromo = promoCode ? PROMO_CODES[promoCode] : null;
  let cartDiscount = 0;
  if (activePromo && cartSubtotal >= activePromo.minSubtotal) {
    cartDiscount =
      activePromo.type === 'percent'
        ? Math.round((cartSubtotal * activePromo.value) / 100)
        : activePromo.value;
  }

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      const promo = PROMO_CODES[code];
      if (!promo) {
        addToast('Invalid promo code. Try TORQ10 or RIDE500.', 'danger');
        return false;
      }
      if (cartSubtotal < promo.minSubtotal) {
        addToast(
          `Code ${code} requires a minimum subtotal of $${promo.minSubtotal.toLocaleString()}.`,
          'danger'
        );
        return false;
      }
      setPromoCode(code);
      addToast(`Promo code ${code} applied!`, 'success');
      return true;
    },
    [cartSubtotal, addToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    addToast('Promo code removed', 'info');
  }, [addToast]);

  // Wishlist Actions
  const toggleWishlist = useCallback(
    (productId) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) addToast(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) addToast(`Saved ${product.name} to wishlist`, 'success');
        return [...prev, productId];
      });
    },
    [addToast]
  );

  const isInWishlist = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  // Compare Actions
  const toggleCompare = useCallback(
    (productId) => {
      const product = getProductById(productId);
      if (!product || product.type !== 'motorcycle') return;
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          addToast(`Removed ${product.name} from comparison`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 3) {
          addToast('You can compare up to 3 motorcycles at once.', 'danger');
          return prev;
        }
        addToast(`Added ${product.name} to comparison`, 'success');
        return [...prev, productId];
      });
    },
    [addToast]
  );

  const setCompareAt = useCallback((index, productId) => {
    setCompareIds((prev) => {
      const next = [...prev];
      if (!productId) return next.filter((_, i) => i !== index);
      if (next.includes(productId)) return prev;
      if (index < next.length) next[index] = productId;
      else next.push(productId);
      return next.slice(0, 3);
    });
  }, []);

  const isInCompare = useCallback((productId) => compareIds.includes(productId), [compareIds]);

  // Product Reviews (Supabase + static sample)
  const fetchReviews = useCallback(async (productId) => {
    const { data, error } = await supabase
      .from('product_reviews')
      .select('id, author, rating, title, comment, created_at')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setDbReviews((prev) => ({
        ...prev,
        [productId]: data.map((r) => ({
          id: r.id,
          author: r.author,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
          date: r.created_at.slice(0, 10),
        })),
      }));
    }
  }, []);

  const getProductReviews = useCallback(
    (product) => {
      const added = dbReviews[product.id] || [];
      return [...added, ...(product.reviews || [])];
    },
    [dbReviews]
  );

  const addReview = useCallback(
    async (productId, review) => {
      const { data, error } = await supabase
        .from('product_reviews')
        .insert({
          product_id: productId,
          user_id: user?.id || null,
          author: review.author,
          rating: review.rating,
          title: review.title,
          comment: review.comment,
        })
        .select()
        .single();

      if (error) {
        addToast('Could not save review. Please try again.', 'danger');
        return false;
      }

      const formatted = {
        id: data.id,
        author: data.author,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
        date: data.created_at.slice(0, 10),
      };
      setDbReviews((prev) => ({
        ...prev,
        [productId]: [formatted, ...(prev[productId] || [])],
      }));
      addToast('Thanks! Your review has been saved.', 'success');
      return true;
    },
    [user?.id, addToast]
  );

  // Supabase Auth: Sign Up, Sign In, Sign Out
  const signUp = useCallback(
    async (email, password, fullName) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });
      if (error) return { error: error.message };
      const needsConfirmation = !data.session;
      if (data.session) {
        addToast(`Welcome to TORQ, ${fullName || email}!`, 'success');
      } else {
        addToast('Account created! Check your email to confirm.', 'info');
      }
      return { data, needsConfirmation };
    },
    [addToast]
  );

  const signIn = useCallback(
    async (email, password) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { error: error.message };
      const mapped = mapSupabaseUser(data.user);
      addToast(`Welcome back, ${mapped?.name || 'Rider'}!`, 'success');
      return { data };
    },
    [addToast]
  );

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    addToast('Signed out successfully', 'info');
  }, [addToast]);

  // Orders (saved to Supabase `orders` table + local cache)
  const placeOrder = useCallback(
    async (orderData) => {
      const { error } = await supabase.from('orders').insert({
        id: orderData.id,
        user_id: user?.id || null,
        full_name: orderData.customer.fullName,
        email: orderData.customer.email,
        phone: orderData.customer.phone,
        address: orderData.customer.address,
        notes: orderData.customer.notes || '',
        delivery_id: orderData.delivery.id,
        delivery_title: orderData.delivery.title,
        estimated_delivery: orderData.estimatedDelivery,
        payment_method: orderData.paymentMethod,
        promo_code: orderData.promoCode || null,
        items: orderData.items,
        subtotal: orderData.subtotal,
        discount: orderData.discount,
        shipping: orderData.shipping,
        tax: orderData.tax,
        total: orderData.total,
        status: 'confirmed',
      });

      if (error) {
        addToast(`Order save failed: ${error.message}`, 'danger');
        return false;
      }

      setOrders((prev) => [orderData, ...prev]);
      clearCart();
      addToast(`Order ${orderData.id} saved & confirmed!`, 'success');
      return true;
    },
    [user?.id, clearCart, addToast]
  );

  const getOrderById = useCallback(
    (id) => orders.find((o) => o.id === id) || null,
    [orders]
  );

  const fetchOrderById = useCallback(
    async (id) => {
      const local = orders.find((o) => o.id === id);
      if (local) return local;
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (!data) return null;
      return {
        id: data.id,
        createdAt: data.created_at,
        estimatedDelivery: data.estimated_delivery,
        customer: {
          fullName: data.full_name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          notes: data.notes,
        },
        delivery: { id: data.delivery_id, title: data.delivery_title },
        paymentMethod: data.payment_method,
        promoCode: data.promo_code,
        items: data.items,
        subtotal: Number(data.subtotal),
        discount: Number(data.discount),
        shipping: Number(data.shipping),
        tax: Number(data.tax),
        total: Number(data.total),
      };
    },
    [orders]
  );

  // Contact / Test-Ride Inquiry (saved to Supabase `contact_inquiries`)
  const submitContactInquiry = useCallback(
    async ({ name, email, subject, message }) => {
      const { error } = await supabase.from('contact_inquiries').insert({
        user_id: user?.id || null,
        name,
        email,
        subject,
        message,
      });
      if (error) {
        addToast('Failed to send message. Please try again.', 'danger');
        return false;
      }
      addToast('Message saved! Our concierge team will respond within 24h.', 'success');
      return true;
    },
    [user?.id, addToast]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        cartDiscount,
        promoCode,
        activePromo,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        compareIds,
        toggleCompare,
        setCompareAt,
        isInCompare,
        fetchReviews,
        getProductReviews,
        addReview,
        user,
        authLoading,
        signUp,
        signIn,
        logout,
        orders,
        placeOrder,
        getOrderById,
        fetchOrderById,
        submitContactInquiry,
        isSearchOpen,
        setIsSearchOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        toasts,
        addToast,
        dismissToast,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
