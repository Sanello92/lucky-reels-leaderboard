import { createApp } from './app.js';
import { InMemoryScoreRepository } from './scores/ScoreRepository.js';

const repository = new InMemoryScoreRepository();

// Demo data so the leaderboard is not empty after a restart.
for (const [name, score] of [
  ['Lucky Bot', 320],
  ['Reel Master', 210],
  ['Beginner', 105],
] as const) {
  await repository.add({ name, score });
}

const port = Number(process.env.PORT) || 3001;

createApp(repository).listen(port, () => {
  console.log(`Lucky Reels API is running on http://localhost:${port}`);
});
