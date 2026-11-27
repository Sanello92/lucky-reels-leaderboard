import cors from 'cors';
import express, { type ErrorRequestHandler, type Express } from 'express';
import type { ScoreRepository } from './scores/ScoreRepository.js';
import { scoresRouter } from './scores/scores.router.js';

/** Builds the Express app. The repository is injected, so tests can pass their own. */
export function createApp(repository: ScoreRepository): Express {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/scores', scoresRouter(repository));

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    // express.json() reports malformed JSON with status 400
    const status = typeof error?.status === 'number' ? error.status : 500;
    if (status >= 500) console.error(error);
    res.status(status).json({ error: status >= 500 ? 'Internal server error' : 'Invalid request' });
  };
  app.use(errorHandler);

  return app;
}
