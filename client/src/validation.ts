import type { NewScore } from './types';

export const NAME_MAX_LENGTH = 20;
export const SCORE_MAX = 1_000_000;

export interface FormErrors {
  name?: string;
  score?: string;
}

/** Client-side check of the form, mirrors the server rules so the user gets instant feedback. */
export function validateForm(name: string, scoreText: string): { value?: NewScore; errors: FormErrors } {
  const errors: FormErrors = {};
  const trimmed = name.trim();
  const score = Number(scoreText);

  if (trimmed.length === 0) errors.name = 'Enter your name';
  else if (trimmed.length > NAME_MAX_LENGTH) errors.name = `Max ${NAME_MAX_LENGTH} characters`;

  if (scoreText.trim() === '' || !Number.isInteger(score) || score < 0 || score > SCORE_MAX) {
    errors.score = `Whole number from 0 to ${SCORE_MAX.toLocaleString('en-US')}`;
  }

  return Object.keys(errors).length > 0 ? { errors } : { value: { name: trimmed, score }, errors };
}

/** Reads ?score=123 from the URL so the game can link here with the player's result. */
export function scoreFromQuery(search: string): string {
  const value = new URLSearchParams(search).get('score');
  return value !== null && /^\d+$/.test(value) ? value : '';
}
