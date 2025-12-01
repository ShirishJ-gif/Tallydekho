/**
 * Custom hook for debouncing values
 * Extracted from LedgerBody.js to make it reusable
 */

import {useState, useEffect} from 'react';

/**
 * Hook to debounce a value
 * @param {*} value - Value to debounce
 * @param {number} delay - Delay in milliseconds (default: 1000)
 * @returns {*} Debounced value
 */
export const useDebounce = (value, delay = 1000) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};

