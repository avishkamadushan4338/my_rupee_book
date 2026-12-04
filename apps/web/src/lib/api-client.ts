import type { ApiError, ApiSuccess } from '@rupee-book/shared-types';

/** Same-origin fetch wrapper: sends the session cookie and the CSRF header. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api/v1${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch', ...init.headers },
  });
  const body = (await res.json()) as ApiSuccess<T> | ApiError;
  if (!body.success) throw body.error;
  return body.data;
}
