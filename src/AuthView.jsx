import React, { useState } from 'react';
import {
  friendlyAuthError,
  loginWithGoogle,
  loginWithUsername,
  registerWithUsername,
  validateUsernameInput,
} from './firebase.js';

export default function AuthView({
  initialMode = 'login',
  onSuccess,
  onSkipGuest,
  isModal = false,
  onClose,
  initialPrefs,
  localProgress,
}) {
  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const check = validateUsernameInput(username);
    if (!check.ok) {
      setError(check.error);
      return;
    }
    if (mode === 'register' && password.length < 6) {
      setError('Password kam az kam 6 characters ka hona chahiye.');
      return;
    }
    if (mode === 'login' && !password) {
      setError('Apna password likhein.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'register') {
        const result = await registerWithUsername(check.normalized, password, initialPrefs, localProgress);
        onSuccess?.(result, 'register');
      } else {
        const user = await loginWithUsername(check.normalized, password);
        onSuccess?.({ user }, 'login');
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      const user = await loginWithGoogle();
      onSuccess?.({ user }, 'google');
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const card = (
    <section
      className={`auth-card glass ${isModal ? 'auth-card-modal' : ''}`}
      role={isModal ? 'dialog' : 'region'}
      aria-modal={isModal ? 'true' : undefined}
      aria-label={mode === 'register' ? 'Create account' : 'Sign in'}
      onClick={(event) => event.stopPropagation()}
    >
      {isModal && onClose && (
        <button className="icon-btn auth-close" onClick={onClose} aria-label="Close login">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}

      <div className="auth-brand">
        <span className="brand-mark"><span>한</span><i /></span>
        <div>
          <strong>Korean EPS Academy</strong>
          <small>PERSONAL STUDY ACCOUNT</small>
        </div>
      </div>

      <div className="auth-heading">
        <h1>{mode === 'register' ? 'Apna account banayein' : 'Wapas khush aamdeed'}</h1>
        <p>
          {mode === 'register'
            ? 'Username aur password se apna progress save karein. Google se bhi sign in kar sakte hain.'
            : 'Apne username aur password se login karein aur apni study progress dobara access karein.'}
        </p>
      </div>

      <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          className={mode === 'login' ? 'active' : ''}
          onClick={() => switchMode('login')}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          className={mode === 'register' ? 'active' : ''}
          onClick={() => switchMode('register')}
        >
          Register
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="auth-field">
          <span>Username</span>
          <input
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck="false"
            maxLength={24}
            placeholder="e.g. ahmed_khan"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            disabled={busy}
            required
          />
          <small>3–24 chars · letters, numbers, underscore (_)</small>
        </label>

        <label className="auth-field">
          <span>Password</span>
          <div className="auth-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              maxLength={128}
              placeholder={mode === 'register' ? 'Kam az kam 6 characters' : 'Apna password likhein'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={busy}
              required
            />
            <button
              type="button"
              className="auth-pw-toggle"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <button className="btn btn-primary btn-full auth-submit" type="submit" disabled={busy}>
          {busy
            ? mode === 'register'
              ? 'Account ban raha hai…'
              : 'Login ho raha hai…'
            : mode === 'register'
              ? 'Create account'
              : 'Login'}
        </button>
      </form>

      <div className="auth-divider"><span>ya</span></div>

      <button className="btn btn-secondary btn-full btn-google" type="button" onClick={handleGoogle} disabled={busy}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M21.8 12.23c0-.68-.06-1.36-.18-2.01H12v3.81h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.45z" />
          <path fill="#34A853" d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22z" />
          <path fill="#FBBC05" d="M6.28 13.73a6 6 0 0 1 0-3.46V7.63H2.87a10 10 0 0 0 0 8.74l3.41-2.64z" />
          <path fill="#EA4335" d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.98 14.76 2 12 2A10 10 0 0 0 2.87 7.63l3.41 2.64C7.09 7.86 9.34 6.06 12 6.06z" />
        </svg>
        Continue with Google
      </button>

      <div className="auth-footnote">
        <span>Apna account use karke apni study progress dobara access karein.</span>
        {!isModal && onSkipGuest && (
          <button type="button" className="text-button auth-guest-link" onClick={onSkipGuest} disabled={busy}>
            Abhi guest mode mein dekhein →
          </button>
        )}
      </div>
    </section>
  );

  if (isModal) {
    return (
      <div className="auth-backdrop" onClick={onClose}>
        {card}
      </div>
    );
  }

  return (
    <div className="auth-screen">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      {card}
    </div>
  );
}

