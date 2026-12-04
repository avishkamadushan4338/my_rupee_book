/** Standard response envelope (Section 9) */
export type ApiSuccess<T> = { success: true; data: T; requestId: string };
export type ApiError = {
  success: false;
  error: { code: string; message: string; details?: { field: string; issue: string }[] };
  requestId: string;
};
export type Paginated<T> = { items: T[]; total: number; page: number; pageCount: number };
