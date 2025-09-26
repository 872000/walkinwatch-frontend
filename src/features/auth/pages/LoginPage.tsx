import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

interface LocationState {
  from?: Location;
}

export function LoginPage() {
  const location = useLocation();
  const state = (location.state ?? {}) as LocationState;
  const { login, status, error, user } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState<string | null>(null);

  if (status === 'authenticated' && user) {
    return <Navigate to={(state.from?.pathname ?? '/') || '/'} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!form.email || !form.password) {
      setFormError('Provide both email and password.');
      return;
    }

    try {
      await login(form.email, form.password);
    } catch (err) {
      // error already handled by auth provider; we just surface message to user
      if (err instanceof Error) {
        setFormError(err.message);
      } else {
        setFormError('Unable to sign in.');
      }
    }
  };

  return (
    <div className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <header>
          <h1 className="auth-title">WalkInWatch Console</h1>
          <p className="auth-subtitle">Sign in to manage appointments and walk-ins</p>
        </header>
        <label className="form-field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
        </label>
        <label className="form-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
        </label>
        {(formError || error) && (
          <p role="alert" className="form-error">
            {formError || error}
          </p>
        )}
        <button
          type="submit"
          className="button button--primary auth-button"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
