import { describe, expect, it } from 'vitest';
import { scoreFromQuery, validateForm } from '../src/validation';

describe('validateForm', () => {
  it('returns a trimmed value for valid input', () => {
    expect(validateForm('  Ann ', '150')).toEqual({ value: { name: 'Ann', score: 150 }, errors: {} });
  });

  it('reports errors for empty name and bad score', () => {
    const { value, errors } = validateForm('   ', '12.5');
    expect(value).toBeUndefined();
    expect(errors.name).toBeDefined();
    expect(errors.score).toBeDefined();
  });

  it('rejects an empty score', () => {
    expect(validateForm('Ann', '').errors.score).toBeDefined();
  });
});

describe('scoreFromQuery', () => {
  it('reads a numeric score from the URL', () => {
    expect(scoreFromQuery('?score=230')).toBe('230');
  });

  it('ignores missing or non-numeric values', () => {
    expect(scoreFromQuery('')).toBe('');
    expect(scoreFromQuery('?score=abc')).toBe('');
  });
});
