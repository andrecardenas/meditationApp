// Generic hook for GET requests with loading, error and refetch support.
import { useCallback, useEffect, useState } from 'react';

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        console.error('Error fetching data:', response.status);
        throw new Error(`Request failed with status ${response.status}`);
      }
      const json = await response.json();
      setData(json);
    } catch (err) {
      console.error('Error fetching data:', err.message);
      setError('Could not load data. Check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
