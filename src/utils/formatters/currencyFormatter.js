/**
 * Currency formatting utilities
 * Centralized currency formatting functions to ensure consistency across the app
 */

/**
 * Format number as currency
 * @param {number|string} value - Value to format
 * @param {string} currency - Currency symbol (default: '₹')
 * @param {Object} options - Intl.NumberFormat options
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value, currency = '₹', options = {}) => {
  try {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numValue) || numValue === null || numValue === undefined) {
      return `${currency} --`;
    }

    const defaultOptions = {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
      ...options,
    };

    return `${currency} ${numValue.toLocaleString('en-IN', defaultOptions)}`;
  } catch (error) {
    return `${currency} --`;
  }
};

/**
 * Format number as Indian currency (₹)
 * @param {number|string} value - Value to format
 * @returns {string} Formatted currency string
 */
export const formatINR = value => formatCurrency(value, '₹');

/**
 * Format number with commas (no currency symbol)
 * @param {number|string} value - Value to format
 * @returns {string} Formatted number string
 */
export const formatNumber = value => {
  try {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numValue) || numValue === null || numValue === undefined) {
      return '--';
    }
    return numValue.toLocaleString('en-IN');
  } catch (error) {
    return '--';
  }
};

/**
 * Format currency with compact notation (K for thousands, L for lakhs)
 * @param {number|string} amount - Amount to format
 * @param {string} currency - Currency symbol (default: '₹')
 * @returns {string} Formatted currency string (e.g., "₹1.2L", "₹5K", "₹500")
 */
export const formatCurrencyCompact = (amount, currency = '₹') => {
  try {
    const numValue = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (isNaN(numValue) || numValue === null || numValue === undefined) {
      return `${currency}--`;
    }

    if (numValue >= 100000) {
      return `${currency}${(numValue / 100000).toFixed(1)}L`;
    } else if (numValue >= 1000) {
      return `${currency}${(numValue / 1000).toFixed(0)}K`;
    } else {
      return `${currency}${numValue.toLocaleString()}`;
    }
  } catch (error) {
    return `${currency}--`;
  }
};

