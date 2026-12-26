import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup';
  const { signIn, signUp } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmNotice, setConfirmNotice] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setConfirmNotice(false);

    if (isSignup && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (isSignup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    if (isSignup) {
      const res = await signUp(email.trim(), password, name.trim());
      setLoading(false);
      if (res.error) {
        setError(res.error);
        return;
      }
      if (res.needsConfirmation) {
        setConfirmNotice(true);
        return;
      }
      navigate('/');
    } else {
      const res = await signIn(email.trim(), password);
      setLoading(false);
      if (res.error) {
        setError(res.error);
        return;
      }
      navigate('/');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-visual">
        <img
          src={isSignup ? '/images/bike-custom.jpg' : '/images/bike-sport-dark.jpg'}
          alt="TORQ performance motorcycle"
        />
        <div className="auth-visual-overlay">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '12px' }}>
            <Zap size={14} fill="currentColor" /> TORQ Rider Club
          </div>
          <h2 className="font-display" style={{ fontSize: '3rem', fontWeight: 800, textTransform: 'uppercase', lineHeight: 0.96, marginBottom: '12px' }}>
            Your Garage.
            <br />
            Your Telemetry.
          </h2>
          <p className="text-secondary" style={{ maxWidth: '420px' }}>
            Save custom wishlists, sync your garage across devices, track orders, and manage your
            rider profile.
          </p>
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-card">
          <span className="section-eyebrow">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </span>
          <h1 className="font-display" style={{ fontSize: '2.6rem', fontWeight: 800, textTransform: 'uppercase', lineHeight: 1, marginBottom: '8px' }}>
            {isSignup ? 'Join TORQ MOTO' : 'Sign In'}
          </h1>
          <p className="text-secondary" style={{ fontSize: '0.92rem', marginBottom: '26px' }}>
            {isSignup
              ? 'Create your TORQ rider account powered by Supabase Auth.'
              : 'Sign in with your TORQ rider email and password.'}
          </p>

          {confirmNotice ? (
            <div className="surface-card" style={{ textAlign: 'center', padding: '28px 20px' }}>
              <CheckCircle2 size={40} color="var(--success)" style={{ margin: '0 auto 12px' }} />
              <h2 className="font-display" style={{ fontSize: '1.6rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                Confirm Your Email
              </h2>
              <p className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '18px' }}>
                We sent a confirmation link to <strong>{email}</strong>. Click the link in your
                inbox, then sign in below.
              </p>
              <Link to="/login" className="btn btn-primary btn-full">
                Go to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }} noValidate>
              {isSignup && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-name">Full Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="auth-email">Email Address</label>
                <input
                  id="auth-email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rider@torqmoto.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="auth-pass">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="auth-pass"
                    type={showPass ? 'text' : 'password'}
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    style={{ paddingRight: '44px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                      display: 'flex',
                    }}
                  >
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {isSignup && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-confirm">Confirm Password</label>
                  <input
                    id="auth-confirm"
                    type={showPass ? 'text' : 'password'}
                    className="form-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'var(--danger-soft)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: 'var(--danger)',
                    fontSize: '0.84rem',
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-lg btn-full"
                style={{ marginTop: '4px' }}
              >
                {loading ? 'Please wait...' : isSignup ? 'Create Account' : 'Sign In'}{' '}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>
          )}

          <p className="text-muted" style={{ fontSize: '0.86rem', textAlign: 'center', marginTop: '24px' }}>
            {isSignup ? (
              <>
                Already have an account?{' '}
                <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  Sign In
                </Link>
              </>
            ) : (
              <>
                New to TORQ?{' '}
                <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  Create an account
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
