/**
 * Helper functions for date filtering across different screens
 */

/**
 * Filters data based on selected status and period
 * @param {Array} data - Array of items to filter
 * @param {string} selectedStatus - Selected status filter ('All', 'Paid', 'Unpaid')
 * @param {string} selectedPeriod - Selected period filter (default: 'June 25')
 * @param {string} dateField - Field name containing the date (default: 'date')
 * @param {string} statusField - Field name containing the status (default: 'status')
 * @param {boolean} useIsPaid - Whether to use isPaid field for status filtering (default: false)
 * @returns {Array} Filtered data array
 */
export const filterDataByStatusAndPeriod = (
  data,
  selectedStatus,
  selectedPeriod,
  dateField = 'date',
  statusField = 'status',
  useIsPaid = false,
) => {
  return data.filter(item => {
    // Filter by status
    let matchesStatus = true;

    if (useIsPaid) {
      // For PurchaseScreen style filtering using isPaid field
      if (selectedStatus === 'Paid') {
        matchesStatus = item.isPaid === true;
      } else if (selectedStatus === 'Unpaid') {
        matchesStatus = item.isPaid === false;
      }
    } else {
      // For SalesScreen/ExpensesScreen style filtering using status field
      matchesStatus =
        selectedStatus === 'All' || item[statusField] === selectedStatus;
    }

    // Filter by period
    let matchesPeriod = true;
    if (selectedPeriod && selectedPeriod !== 'June 25') {
      const currentYear = new Date().getFullYear();

      // Handle date range selection
      if (selectedPeriod.includes(' to ')) {
        // Date range selection (format: "YYYY-MM-DD to YYYY-MM-DD")
        const [startDateStr, endDateStr] = selectedPeriod.split(' to ');
        console.log('Date Range - Start:', startDateStr, 'End:', endDateStr);

        // Parse start and end dates (format: "YYYY-MM-DD")
        const startDateParts = startDateStr.split('-');
        const endDateParts = endDateStr.split('-');

        if (startDateParts.length === 3 && endDateParts.length === 3) {
          const startYear = parseInt(startDateParts[0]);
          const startMonth = parseInt(startDateParts[1]) - 1; // Month is 0-indexed
          const startDay = parseInt(startDateParts[2]);

          const endYear = parseInt(endDateParts[0]);
          const endMonth = parseInt(endDateParts[1]) - 1; // Month is 0-indexed
          const endDay = parseInt(endDateParts[2]);

          console.log(
            'Start - Day:',
            startDay,
            'Month:',
            startMonth,
            'Year:',
            startYear,
          );
          console.log(
            'End - Day:',
            endDay,
            'Month:',
            endMonth,
            'Year:',
            endYear,
          );

          // Parse item date (format: "10 Jul")
          const dateMatch = item[dateField].match(/(\d+)\s+(\w+)/);
          if (dateMatch) {
            const itemDay = parseInt(dateMatch[1]);
            const monthName = dateMatch[2];
            console.log('Item parsed - Day:', itemDay, 'Month:', monthName);

            // Convert month name to number
            const monthMap = {
              Jan: 0,
              Feb: 1,
              Mar: 2,
              Apr: 3,
              May: 4,
              Jun: 5,
              Jul: 6,
              Aug: 7,
              Sep: 8,
              Oct: 9,
              Nov: 10,
              Dec: 11,
            };

            const itemMonth = monthMap[monthName];
            if (itemMonth !== undefined) {
              // Check if item date is within range (inclusive)
              const itemYear = currentYear;

              const isAfterStart =
                itemYear > startYear ||
                (itemYear === startYear && itemMonth > startMonth) ||
                (itemYear === startYear &&
                  itemMonth === startMonth &&
                  itemDay >= startDay);

              const isBeforeEnd =
                itemYear < endYear ||
                (itemYear === endYear && itemMonth < endMonth) ||
                (itemYear === endYear &&
                  itemMonth === endMonth &&
                  itemDay <= endDay);

              matchesPeriod = isAfterStart && isBeforeEnd;
              console.log('Matches Period (Range):', matchesPeriod);
            }
          }
        }
      } else {
        // Single date selection (format: "YYYY-MM-DD")
        console.log('Single date format detected:', selectedPeriod);

        // Parse the YYYY-MM-DD format
        const selectedDateParts = selectedPeriod.split('-');
        console.log('Selected Date Parts:', selectedDateParts);

        if (selectedDateParts.length === 3) {
          const selectedYear = parseInt(selectedDateParts[0]);
          const selectedMonth = parseInt(selectedDateParts[1]) - 1; // Month is 0-indexed
          const selectedDay = parseInt(selectedDateParts[2]);
          console.log(
            'Selected - Year:',
            selectedYear,
            'Month:',
            selectedMonth,
            'Day:',
            selectedDay,
          );

          // Parse item date (format: "10 Jul")
          const dateMatch = item[dateField].match(/(\d+)\s+(\w+)/);
          if (dateMatch) {
            const itemDay = parseInt(dateMatch[1]);
            const monthName = dateMatch[2];
            console.log('Item parsed - Day:', itemDay, 'Month:', monthName);

            // Convert month name to number
            const monthMap = {
              Jan: 0,
              Feb: 1,
              Mar: 2,
              Apr: 3,
              May: 4,
              Jun: 5,
              Jul: 6,
              Aug: 7,
              Sep: 8,
              Oct: 9,
              Nov: 10,
              Dec: 11,
            };

            const itemMonth = monthMap[monthName];
            if (itemMonth !== undefined) {
              // For single date comparison, we should also check the year
              // But since item.date doesn't include year, we'll assume current year
              matchesPeriod =
                itemDay === selectedDay &&
                itemMonth === selectedMonth &&
                selectedYear === currentYear;
              console.log('Matches Period (Single):', matchesPeriod);
            }
          }
        }
      }
    }

    return matchesStatus && matchesPeriod;
  });
};

/**
 * Formats a date string for display (e.g., "10 Jul" -> "10/07/2025")
 * @param {string} dateStr - Date string in format "DD Mon"
 * @param {number} year - Year to use (default: current year)
 * @returns {string} Formatted date string
 */
export const formatDateForDisplay = (
  dateStr,
  year = new Date().getFullYear(),
) => {
  const dateMatch = dateStr.match(/(\d+)\s+(\w+)/);
  if (dateMatch) {
    const day = parseInt(dateMatch[1]);
    const monthName = dateMatch[2];

    const monthMap = {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    };

    const month = monthMap[monthName];
    if (month) {
      return `${day.toString().padStart(2, '0')}/${month
        .toString()
        .padStart(2, '0')}/${year}`;
    }
  }
  return dateStr;
};
