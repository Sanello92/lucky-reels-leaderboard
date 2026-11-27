import { randomUUID } from 'node:crypto';
import type { NewScore, Score } from './types.js';

/**
 * Storage abstraction (Repository pattern). Routes depend on this interface,
 * so the in-memory store can be swapped for a database without touching the API layer.
 */
export interface ScoreRepository {
  add(score: NewScore): Promise<Score>;
  top(limit: number): Promise<Score[]>;
}

export class InMemoryScoreRepository implements ScoreRepository {
  private readonly scores: Score[] = [];

  constructor(
    private readonly now: () => Date = () => new Date(),
    private readonly createId: () => string = () => randomUUID(),
  ) {}

  async add(input: NewScore): Promise<Score> {
    const score: Score = { id: this.createId(), ...input, createdAt: this.now().toISOString() };
    this.scores.push(score);
    return score;
  }

  /** Highest score first; on a tie, whoever reached it earlier ranks higher. */
  async top(limit: number): Promise<Score[]> {
    return [...this.scores]
      .sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt))
      .slice(0, limit);
  }
}
