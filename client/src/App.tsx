import { useState } from 'react';
import { Leaderboard } from './components/Leaderboard';
import { ScoreForm } from './components/ScoreForm';
import { useScores } from './hooks/useScores';
import type { Score } from './types';

const GAME_URL = 'https://sanello92.github.io/lucky-reels/';

export function App() {
  const { scores, status, refreshing, updatedAt, slow, reload } = useScores(10);
  const [lastSavedId, setLastSavedId] = useState<string>();

  async function handleSubmitted(score: Score) {
    setLastSavedId(score.id);
    await reload();
  }

  return (
    <main className="page">
      <header>
        <h1>Lucky Reels</h1>
        <p className="muted">
          Leaderboard · <a href={GAME_URL}>Play the game</a>
        </p>
      </header>

      <section className="card" aria-labelledby="submit-title">
        <h2 id="submit-title">Add your result</h2>
        <ScoreForm onSubmitted={handleSubmitted} />
      </section>

      <section className="card" aria-labelledby="top-title">
        <div className="card-head">
          <h2 id="top-title">Top 10</h2>
          <button type="button" className="secondary" onClick={() => void reload()} disabled={refreshing}>
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
        {updatedAt && (
          <p className="muted updated" aria-live="polite">
            Updated at {updatedAt.toLocaleTimeString('en-GB')}
          </p>
        )}

        {status === 'loading' && <p className="muted">{slow ? 'Waking up the server (free hosting), up to a minute…' : 'Loading…'}</p>}
        {status === 'error' && (
          <p className="error" role="alert">
            Could not load scores. <button type="button" className="link" onClick={() => void reload()}>Try again</button>
          </p>
        )}
        {status === 'ready' && <Leaderboard scores={scores} highlightId={lastSavedId} />}
      </section>

      <footer className="muted">Demo project · React + TypeScript · Node.js + Express</footer>
    </main>
  );
}
