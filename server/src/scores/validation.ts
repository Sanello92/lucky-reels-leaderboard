import type { NewScore } from './types.js';

export const NAME_MAX_LENGTH = 20;
export const SCORE_MAX = 1_000_000;

export type ValidationResult = { ok: true; value: NewScore } | { ok: false; errors: string[] };

/** Validates and normalizes the request body for a new score. Pure function, easy to unit-test. */
export function validateNewScore(input: unknown): ValidationResult {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, errors: ['Body must be a JSON object'] };
  }

  const { name, score } = input as Record<string, unknown>;
  const errors: string[] = [];

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (trimmedName.length < 1 || trimmedName.length > NAME_MAX_LENGTH) {
    errors.push(`name must be 1-${NAME_MAX_LENGTH} characters`);
  }

  const isValidScore = typeof score === 'number' && Number.isInteger(score) && score >= 0 && score <= SCORE_MAX;
  if (!isValidScore) {
    errors.push(`score must be an integer from 0 to ${SCORE_MAX}`);
  }

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, value: { name: trimmedName, score: score as number } };
}
