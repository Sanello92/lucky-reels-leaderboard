import { useState, type FormEvent } from 'react';
import { ApiError, submitScore } from '../api';
import type { Score } from '../types';
import { NAME_MAX_LENGTH, scoreFromQuery, validateForm, type FormErrors } from '../validation';

interface Props {
  onSubmitted: (score: Score) => void;
}

export function ScoreForm({ onSubmitted }: Props) {
  const [name, setName] = useState('');
  const [scoreText, setScoreText] = useState(() => scoreFromQuery(window.location.search));
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setServerError('');

    const { value, errors: formErrors } = validateForm(name, scoreText);
    setErrors(formErrors);
    if (!value) return;

    setSending(true);
    try {
      const saved = await submitScore(value);
      onSubmitted(saved);
      setScoreText('');
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : 'Server is not available, try again later');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="score-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          maxLength={NAME_MAX_LENGTH}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder="Your name"
          autoComplete="nickname"
        />
        {errors.name && <span id="name-error" className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="score">Score</label>
        <input
          id="score"
          inputMode="numeric"
          value={scoreText}
          onChange={(e) => setScoreText(e.target.value)}
          aria-invalid={Boolean(errors.score)}
          aria-describedby={errors.score ? 'score-error' : undefined}
          placeholder="e.g. 150"
        />
        {errors.score && <span id="score-error" className="error">{errors.score}</span>}
      </div>

      <button type="submit" disabled={sending}>
        {sending ? 'Saving…' : 'Submit score'}
      </button>
      {serverError && <p className="error" role="alert">{serverError}</p>}
    </form>
  );
}
