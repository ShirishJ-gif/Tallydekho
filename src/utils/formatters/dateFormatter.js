/**
 * Date formatting utilities
 * Centralized date formatting functions to ensure consistency across the app
 */

/**
 * Format date to locale string
 * @param {string|Date} date - Date string or Date object
 * @param {Object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatDate = (date, options = {}) => {
  try {
    if (!date) return 'Not available';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return 'Invalid date';

    const defaultOptions = {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      ...options,
    };

    return dateObj.toLocaleString('en-IN', defaultOptions);
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Format date to short format (e.g., "10 Jul")
 * @param {string|Date} date - Date string or Date object
 * @returns {string} Formatted date string
 */
export const formatDateShort = date => {
  try {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return '';

    return dateObj.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    });
  } catch (error) {
    return '';
  }
};

/**
 * Format date to full date string (e.g., "10 Jul 2024")
 * @param {string|Date} date - Date string or Date object
 * @returns {string} Formatted date string
 */
export const formatDateFull = date => {
  try {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return '';

    return dateObj.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch (error) {
    return '';
  }
};

/**
 * Format date range
 * @param {string|Date} startDate - Start date
 * @param {string|Date} endDate - End date
 * @returns {string} Formatted date range string
 */
export const formatDateRange = (startDate, endDate) => {
  if (!startDate || !endDate) return '';
  return `${formatDateShort(startDate)} - ${formatDateShort(endDate)}`;
};

/**
 * Format date for calendar display (e.g., "10 Jul 24")
 * @param {string} dateStr - Date string in format "YYYY-MM-DD"
 * @returns {string} Formatted date string (e.g., "10 Jul 24")
 */
export const formatDateCalendar = dateStr => {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year.slice(-2)}`;
};

