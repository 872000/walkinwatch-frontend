// export interface ApiError extends Error {
//   status?: number;
//   details?: unknown;
// }

// interface RequestOptions extends Omit<RequestInit, 'body'> {
//   query?: Record<string, string | number | boolean | undefined>;
//   body?: unknown;
// }

// const buildUrl = (baseUrl: string, path: string, query?: RequestOptions['query']) => {
//   const trimmedBase = baseUrl.replace(/\/$/, '');
//   const trimmedPath = path.startsWith('http') ? path : `${trimmedBase}/${path.replace(/^\//, '')}`;
//   const url = new URL(trimmedPath);

//   if (query) {
//     Object.entries(query).forEach(([key, value]) => {
//       if (value === undefined || value === null) {
//         return;
//       }
//       url.searchParams.set(key, String(value));
//     });
//   }

//   return url.toString();
// };

// export async function apiRequest<T>(
//   baseUrl: string,
//   path: string,
//   { query, headers = {}, body, credentials, ...init }: RequestOptions = {},
// ): Promise<T> {
//   const url = buildUrl(baseUrl, path, query);
//   const finalHeaders = new Headers(headers);

//   const hasFormData = body instanceof FormData;
//   if (!hasFormData && !finalHeaders.has('Content-Type')) {
//     finalHeaders.set('Content-Type', 'application/json');
//   }

//   const response = await fetch(url, {
//     ...init,
//     headers: finalHeaders,
//     body: hasFormData ? (body as BodyInit) : body ? JSON.stringify(body) : undefined,
//     credentials: credentials ?? 'include',
//   });

//   const contentType = response.headers.get('content-type');
//   const isJson = contentType?.includes('application/json');
//   const payload = isJson ? await response.json() : await response.text();

//   if (!response.ok) {
//     const error: ApiError = new Error(
//       typeof payload === 'string' ? payload : payload?.message || 'Request failed',
//     );
//     error.status = response.status;
//     error.details = payload;
//     throw error;
//   }

//   return payload as T;
// }



export interface ApiError extends Error {
  status?: number;
  details?: unknown;
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
}

const buildUrl = (baseUrl: string, path: string, query?: RequestOptions['query']) => {
  const trimmedBase = baseUrl.replace(/\/$/, '');
  const trimmedPath = path.startsWith('http') ? path : `${trimmedBase}/${path.replace(/^\//, '')}`;
  const url = new URL(trimmedPath);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      url.searchParams.set(key, String(value));
    });
  }

  return url.toString();
};

export async function apiRequest<T>(
  baseUrl: string,
  path: string,
  { query, headers = {}, body, credentials, ...init }: RequestOptions = {},
): Promise<T> {
  const url = buildUrl(baseUrl, path, query);
  const finalHeaders = new Headers(headers);

  // ✅ Automatically attach JSON content type if not form-data
  const hasFormData = body instanceof FormData;
  if (!hasFormData && !finalHeaders.has('Content-Type')) {
    finalHeaders.set('Content-Type', 'application/json');
  }

  // ✅ Automatically attach token from localStorage
  const token = localStorage.getItem('token');
  if (token) {
    finalHeaders.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...init,
    headers: finalHeaders,
    body: hasFormData ? (body as BodyInit) : body ? JSON.stringify(body) : undefined,
    credentials: credentials ?? 'include',
  });

  const contentType = response.headers.get('content-type');
  const isJson = contentType?.includes('application/json');
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const error: ApiError = new Error(
      typeof payload === 'string' ? payload : payload?.message || 'Request failed',
    );
    error.status = response.status;
    error.details = payload;
    throw error;
  }

  return payload as T;
}
