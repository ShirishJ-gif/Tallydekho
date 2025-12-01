/**
 * Custom hook for date filtering
 * Extracted from multiple components to standardize date range filtering
 */

import {useState, useMemo} from 'react';

/**
 * Hook for managing date filter state and logic
 * @param {Array} data - Array of items to filter
 * @param {Object} options - Configuration options
 * @param {string} options.dateField - Field name containing the date (default: 'date')
 * @param {string} options.statusField - Field name containing the status (default: 'status')
 * @returns {Object} Filter state and filtered data
 */
export const useDateFilter = (data = [], options = {}) => {
  const {
    dateField = 'date',
    statusField = 'status',
  } = options;

  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [dateRange, setDateRange] = useState({startDate: null, endDate: null});

  /**
   * Filter data based on selected period and status
   */
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    return data.filter(item => {
      // Filter by status
      let matchesStatus = true;
      if (selectedStatus && selectedStatus !== 'All') {
        const itemStatus = item[statusField];
        if (itemStatus !== selectedStatus) {
          matchesStatus = false;
        }
      }

      if (!matchesStatus) return false;

      // Filter by date period
      if (!selectedPeriod && !dateRange.startDate) {
        return true; // No date filter applied
      }

      const itemDate = item[dateField];
      if (!itemDate) return false;

      // Handle date range
      if (dateRange.startDate && dateRange.endDate) {
        const itemDateObj = parseDate(itemDate);
        const startDateObj = new Date(dateRange.startDate);
        const endDateObj = new Date(dateRange.endDate);

        if (itemDateObj < startDateObj || itemDateObj > endDateObj) {
          return false;
        }
      } else if (dateRange.startDate) {
        const itemDateObj = parseDate(itemDate);
        const startDateObj = new Date(dateRange.startDate);
        if (itemDateObj < startDateObj) {
          return false;
        }
      }

      // Handle period strings (e.g., "7D", "1M", "3M")
      if (selectedPeriod) {
        const today = new Date();
        const itemDateObj = parseDate(itemDate);

        switch (selectedPeriod) {
          case '7D': {
            const sevenDaysAgo = new Date(today);
            sevenDaysAgo.setDate(today.getDate() - 7);
            return itemDateObj >= sevenDaysAgo && itemDateObj <= today;
          }
          case '1M': {
            const oneMonthAgo = new Date(today);
            oneMonthAgo.setMonth(today.getMonth() - 1);
            return itemDateObj >= oneMonthAgo && itemDateObj <= today;
          }
          case '3M': {
            const threeMonthsAgo = new Date(today);
            threeMonthsAgo.setMonth(today.getMonth() - 3);
            return itemDateObj >= threeMonthsAgo && itemDateObj <= today;
          }
          case '6M': {
            const sixMonthsAgo = new Date(today);
            sixMonthsAgo.setMonth(today.getMonth() - 6);
            return itemDateObj >= sixMonthsAgo && itemDateObj <= today;
          }
          default:
            return true;
        }
      }

      return true;
    });
  }, [data, selectedPeriod, selectedStatus, dateRange, dateField, statusField]);

  /**
   * Parse date from various formats
   */
  const parseDate = dateStr => {
    if (!dateStr) return new Date();

    // If already a Date object
    if (dateStr instanceof Date) return dateStr;

    // Try parsing as ISO string
    const isoDate = new Date(dateStr);
    if (!isNaN(isoDate.getTime())) return isoDate;

    // Try parsing format like "10 Jul" or "10 Jul 2024"
    const dateMatch = dateStr.match(/(\d+)\s+(\w+)(?:\s+(\d+))?/);
    if (dateMatch) {
      const day = parseInt(dateMatch[1]);
      const monthName = dateMatch[2];
      const year = dateMatch[3] ? parseInt(dateMatch[3]) : new Date().getFullYear();

      const monthMap = {
        Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
        Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
      };

      const month = monthMap[monthName];
      if (month !== undefined) {
        return new Date(year, month, day);
      }
    }

    return new Date();
  };

  return {
    selectedPeriod,
    setSelectedPeriod,
    selectedStatus,
    setSelectedStatus,
    dateRange,
    setDateRange,
    filteredData,
  };
};

