import { useCallback, useEffect, useState } from 'react';
import { fetchScores } from '../api';
import type { Score } from '../types';

type Status = 'loading' | 'ready' | 'error';

/** Loads the leaderboard. `slow` turns on if the free server is waking up (cold start). */
export function useScores(limit = 10) {
  const [scores, setScores] = useState<Score[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [slow, setSlow] = useState(false);

  const reload = useCallback(async () => {
    const slowTimer = setTimeout(() => setSlow(true), 3000);
    try {
      setScores(await fetchScores(limit));
      setStatus('ready');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
    }
  }, [limit]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { scores, status, slow, reload };
}
