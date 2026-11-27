import type { Score } from '../types';

interface Props {
  scores: Score[];
  highlightId?: string;
}

const MEDALS = ['🥇', '🥈', '🥉'];

export function Leaderboard({ scores, highlightId }: Props) {
  if (scores.length === 0) {
    return <p className="muted">No scores yet — be the first!</p>;
  }

  return (
    <table className="leaderboard">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Player</th>
          <th scope="col" className="num">Score</th>
          <th scope="col" className="num">Date</th>
        </tr>
      </thead>
      <tbody>
        {scores.map((s, index) => (
          <tr key={s.id} className={s.id === highlightId ? 'highlight' : undefined}>
            <td>{MEDALS[index] ?? index + 1}</td>
            <td>{s.name}</td>
            <td className="num">{s.score.toLocaleString('en-US')}</td>
            <td className="num muted">{new Date(s.createdAt).toLocaleDateString('en-GB')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
