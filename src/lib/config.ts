const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';
const DEFAULT_WS_URL = 'ws://localhost:3001/ws';

const toAbsoluteUrl = (value: string, fallback: string) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return fallback;
  }

  try {
    return new URL(trimmed).toString();
  } catch {
    return fallback;
  }
};

const resolveWsUrl = (value: string | undefined) => {
  if (!value) {
    return DEFAULT_WS_URL;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return DEFAULT_WS_URL;
  }

  const candidate = /^wss?:\/\//i.test(trimmed) ? trimmed : `ws://${trimmed.replace(/^\/+/, '')}`;
  try {
    return new URL(candidate).toString();
  } catch {
    return DEFAULT_WS_URL;
  }
};

export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL
    ? toAbsoluteUrl(import.meta.env.VITE_API_BASE_URL, DEFAULT_API_BASE_URL)
    : DEFAULT_API_BASE_URL,
  wsUrl: resolveWsUrl(import.meta.env.VITE_WS_URL),
};
