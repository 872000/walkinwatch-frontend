import type { AuthResponse, AuthUser } from '@walkinwatch/common/types';

export type { AuthResponse, AuthUser };

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'error';

export interface AuthContextValue {
  user: AuthUser | null;
  status: AuthStatus;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}
