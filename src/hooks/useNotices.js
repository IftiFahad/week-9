import { useCallback, useEffect, useState } from 'react';
import { fetchNotices } from '../services/api';

export default function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  const retry = useCallback(() => setReloadCount((count) => count + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    async function loadNotices() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchNotices(controller.signal);
        setNotices(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Could not load notices. Please make sure the mock API is running, then try again.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadNotices();
    return () => controller.abort();
  }, [reloadCount]);

  return { notices, loading, error, retry };
}
