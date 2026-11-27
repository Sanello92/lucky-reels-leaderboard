import { Router } from 'express';
import type { ScoreRepository } from './ScoreRepository.js';
import { validateNewScore } from './validation.js';

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

export function scoresRouter(repository: ScoreRepository): Router {
  const router = Router();

  // GET /api/scores?limit=10 — top scores
  router.get('/', async (req, res, next) => {
    try {
      const requested = Number(req.query.limit);
      const limit = Number.isInteger(requested) && requested > 0 ? Math.min(requested, MAX_LIMIT) : DEFAULT_LIMIT;
      res.json(await repository.top(limit));
    } catch (error) {
      next(error);
    }
  });

  // POST /api/scores { name, score } — save a result
  router.post('/', async (req, res, next) => {
    try {
      const result = validateNewScore(req.body);
      if (!result.ok) {
        res.status(400).json({ errors: result.errors });
        return;
      }
      res.status(201).json(await repository.add(result.value));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
