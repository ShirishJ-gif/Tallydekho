/**
 * Custom hook for API calls with loading and error states
 * Reduces boilerplate in components
 */

import {useState, useCallback} from 'react';
import {Logger} from '../../services';

/**
 * Hook for managing API call state
 * @param {Function} apiFunction - API function to call
 * @returns {Object} API state and call function
 */
export const useApi = (apiFunction) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const execute = useCallback(
    async (...args) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFunction(...args);
        setData(result);
        return result;
      } catch (err) {
        Logger.error('API call failed', err);
        setError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction],
  );

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setData(null);
  }, []);

  return {
    loading,
    error,
    data,
    execute,
    reset,
  };
};

