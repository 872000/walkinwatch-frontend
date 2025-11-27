// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import type { ReactNode } from 'react';

// import { fetchCurrentUser, login as loginRequest, logout as logoutRequest } from './api';
// import { AuthContext } from './context';
// import { useOperationsStore } from '../../lib/operationsStore';
// import type {
//   AuthContextValue,
//   AuthStatus,
//   AuthUser,
// } from './types';

// import type { ApiError } from '../../lib/httpClient';

// const resetOperationsStore = () => {
//   try {
//     useOperationsStore.getState().reset();
//   } catch (error) {
//     console.warn('Unable to reset operations store', error);
//   }
// };

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<AuthUser | null>(null);
//   const [status, setStatus] = useState<AuthStatus>('idle');
//   const [error, setError] = useState<string | null>(null);
//   const initializing = useRef(true);

//   const login = useCallback(async (email: string, password: string) => {
//     setStatus('loading');
//     setError(null);
//     try {
//       await loginRequest(email, password);
//       const profile = await fetchCurrentUser();
//       setUser(profile);
//       setStatus('authenticated');
//       setError(null);
//     } catch (err) {
//       setStatus('error');
//       setError(err instanceof Error ? err.message : 'Unable to sign in');
//       throw err;
//     }
//   }, []);

//   const logout = useCallback(() => {
//     logoutRequest().catch(() => {
//       // best effort; surface state changes regardless of network hiccups
//     });
//     setUser(null);
//     resetOperationsStore();
//     setStatus('unauthenticated');
//     setError(null);
//   }, []);

//   useEffect(() => {
//     const controller = new AbortController();

//     const hydrate = async () => {
//       setStatus('loading');
//       try {
//         const profile = await fetchCurrentUser({ signal: controller.signal });
//         setUser(profile);
//         setStatus('authenticated');
//         setError(null);
//       } catch (err) {
//         if (controller.signal.aborted) {
//           return;
//         }
//         resetOperationsStore();
//         setUser(null);
//         if ((err as ApiError)?.status === 401) {
//           setStatus('unauthenticated');
//           setError(null);
//         } else {
//           setStatus('error');
//           setError(err instanceof Error ? err.message : 'Unable to verify session');
//         }
//       } finally {
//         initializing.current = false;
//       }
//     };

//     hydrate();

//     return () => {
//       controller.abort();
//     };
//   }, []);

//   const value = useMemo<AuthContextValue>(() => ({
//     user,
//     status: initializing.current ? 'loading' : status,
//     error,
//     login,
//     logout,
//   }), [user, status, error, login, logout]);

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }



import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { fetchCurrentUser, login as loginRequest, logout as logoutRequest } from './api';
import { AuthContext } from './context';
import { useOperationsStore } from '../../lib/operationsStore';
import type { AuthContextValue, AuthStatus, AuthUser } from './types';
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

  // ✅ Updated login flow
  const login = useCallback(async (email: string, password: string) => {
    setStatus('loading');
    setError(null);
    try {
      // 1️⃣ Perform login and get token + user
      const { token, user } = await loginRequest(email, password);

      // 2️⃣ Save token in localStorage for all API calls
      localStorage.setItem('token', token);

      // 3️⃣ Update user state and status
      setUser(user);
      setStatus('authenticated');
      setError(null);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Unable to sign in');
      throw err;
    }
  }, []);

  // ✅ Logout clears token + resets state
  const logout = useCallback(() => {
    logoutRequest().catch(() => {
      // best effort; ignore network errors during logout
    });
    localStorage.removeItem('token');
    setUser(null);
    resetOperationsStore();
    setStatus('unauthenticated');
    setError(null);
  }, []);

  // ✅ Auto-hydrate session on mount
  useEffect(() => {
    const controller = new AbortController();

    const hydrate = async () => {
      setStatus('loading');
      try {
        const profile = await fetchCurrentUser({ signal: controller.signal });
        setUser(profile);
        setStatus('authenticated');
        setError(null);
      } catch (err: any) {
        // if (controller.signal.aborted) return;
        if (controller.signal.aborted) return;
          if (err?.message === "jwt expired" || err?.response?.status === 401) {
              setUser(null);
              setStatus("unauthenticated");
              localStorage.removeItem("token");
              return;
          }

        resetOperationsStore();
        setUser(null);
        localStorage.removeItem('token');
        if ((err as ApiError)?.status === 401) {
          setStatus('unauthenticated');
          setError(null);
        } else {
          setStatus('error');
          setError(err instanceof Error ? err.message : 'Unable to verify session');
        }
      } finally {
        initializing.current = false;
      }
    };

    hydrate();

    return () => {
      controller.abort();
    };
  }, []);

  // ✅ Memoize context value
  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status: initializing.current ? 'loading' : status,
      error,
      login,
      logout,
    }),
    [user, status, error, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}



