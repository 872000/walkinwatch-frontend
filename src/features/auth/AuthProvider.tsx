import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import {
  fetchCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  refreshSession as refreshSessionRequest,
} from './api';
import { AuthContext } from './context';
import { useOperationsStore } from '../../lib/operationsStore';
import type {
  AuthContextValue,
  AuthStatus,
  AuthUser,
} from './types';

import type { ApiError } from '../../lib/httpClient';

const resetOperationsStore = () => {
  try {
    useOperationsStore.getState().reset();
  } catch (error) {
    console.warn('Unable to reset operations store', error);
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const initializing = useRef(true);

  const login = useCallback(async (email: string, password: string) => {
    setStatus('loading');
    setError(null);
    try {
      await loginRequest(email, password);
      const profile = await fetchCurrentUser();
      setUser(profile);
      setStatus('authenticated');
      setError(null);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Unable to sign in');
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    logoutRequest().catch(() => {
      // best effort; surface state changes regardless of network hiccups
    });
    setUser(null);
    resetOperationsStore();
    setStatus('unauthenticated');
    setError(null);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const hydrate = async () => {
      setStatus('loading');
      try {
        const profile = await fetchCurrentUser({ signal: controller.signal });
        setUser(profile);
        setStatus('authenticated');
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        const apiError = err as ApiError;
        if (apiError?.status === 401) {
          try {
            await refreshSessionRequest();
            const profile = await fetchCurrentUser({ signal: controller.signal });
            setUser(profile);
            setStatus('authenticated');
            setError(null);
            return;
          } catch {
            if (controller.signal.aborted) {
              return;
            }
            resetOperationsStore();
            setUser(null);
            setStatus('unauthenticated');
            setError(null);
            return;
          }
        }

        resetOperationsStore();
        setUser(null);
        setStatus('error');
        setError(err instanceof Error ? err.message : 'Unable to verify session');
      } finally {
        initializing.current = false;
      }
    };

    hydrate();

    return () => {
      controller.abort();
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    status: initializing.current ? 'loading' : status,
    error,
    login,
    logout,
  }), [user, status, error, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
