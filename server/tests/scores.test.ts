import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { InMemoryScoreRepository } from '../src/scores/ScoreRepository.js';
import { validateNewScore } from '../src/scores/validation.js';

const newApp = () => createApp(new InMemoryScoreRepository());

describe('validateNewScore', () => {
  it('accepts a valid score and trims the name', () => {
    expect(validateNewScore({ name: '  Ann  ', score: 120 })).toEqual({ ok: true, value: { name: 'Ann', score: 120 } });
  });

  it('rejects empty names, negative and fractional scores', () => {
    const result = validateNewScore({ name: ' ', score: -1.5 });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toHaveLength(2);
  });

  it('rejects non-object bodies', () => {
    expect(validateNewScore(null).ok).toBe(false);
    expect(validateNewScore([1, 2]).ok).toBe(false);
  });
});

describe('Scores API', () => {
  it('saves a score and returns it in the leaderboard', async () => {
    const app = newApp();
    const created = await request(app).post('/api/scores').send({ name: 'Ann', score: 120 }).expect(201);
    expect(created.body).toMatchObject({ name: 'Ann', score: 120 });
    expect(created.body.id).toBeTypeOf('string');

    const list = await request(app).get('/api/scores').expect(200);
    expect(list.body).toHaveLength(1);
    expect(list.body[0]).toMatchObject({ name: 'Ann', score: 120 });
  });

  it('sorts by score and respects the limit', async () => {
    const app = newApp();
    for (const [name, score] of [['A', 10], ['B', 50], ['C', 30]] as const) {
      await request(app).post('/api/scores').send({ name, score }).expect(201);
    }
    const res = await request(app).get('/api/scores?limit=2').expect(200);
    expect(res.body.map((s: { name: string }) => s.name)).toEqual(['B', 'C']);
  });

  it('returns 400 with errors for invalid input', async () => {
    const res = await request(newApp()).post('/api/scores').send({ name: '', score: 'many' }).expect(400);
    expect(res.body.errors).toHaveLength(2);
  });

  it('returns 400 for malformed JSON', async () => {
    await request(newApp()).post('/api/scores').set('Content-Type', 'application/json').send('{bad json').expect(400);
  });

  it('has a health check and a 404 for unknown routes', async () => {
    const app = newApp();
    await request(app).get('/api/health').expect(200, { status: 'ok' });
    await request(app).get('/api/unknown').expect(404);
  });
});
