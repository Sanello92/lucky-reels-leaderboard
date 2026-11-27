import type { NewScore, Score } from './types';

// Empty in development: requests go to /api and the Vite proxy forwards them to http://localhost:3001.
export const API_URL: string = import.meta.env.VITE_API_URL || '';

export class ApiError extends Error {}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errors = (body as { errors?: string[] } | null)?.errors;
    throw new ApiError(errors?.join(', ') ?? `Request failed (${response.status})`);
  }
  return body as T;
}

export const fetchScores = (limit = 10): Promise<Score[]> => request<Score[]>(`/api/scores?limit=${limit}`);

export const submitScore = (score: NewScore): Promise<Score> =>
  request<Score>('/api/scores', { method: 'POST', body: JSON.stringify(score) });
