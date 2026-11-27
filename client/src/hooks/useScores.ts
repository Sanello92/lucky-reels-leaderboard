import { useCallback, useEffect, useState } from 'react';
import { fetchScores } from '../api';
import type { Score } from '../types';

type Status = 'loading' | 'ready' | 'error';

/**
 * Loads the leaderboard.
 * `refreshing` is true during any request (first load or Refresh), `updatedAt` is the time of the last successful load,
 * `slow` turns on if the free server is waking up (cold start).
 */
export function useScores(limit = 10) {
  const [scores, setScores] = useState<Score[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date>();
  const [slow, setSlow] = useState(false);

  const reload = useCallback(async () => {
    setRefreshing(true);
    const slowTimer = setTimeout(() => setSlow(true), 3000);
    try {
      setScores(await fetchScores(limit));
      setStatus('ready');
      setUpdatedAt(new Date());
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      setRefreshing(false);
    }
  }, [limit]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { scores, status, refreshing, updatedAt, slow, reload };
}
