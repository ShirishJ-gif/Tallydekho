/**
 * Custom hook for multi-select functionality
 * Extracted from StockLedgerScreen, ExpiryScheduleScreen, NegativeStockExceptionsScreen
 * Provides reusable multi-select logic with long press and tap handlers
 */

import {useState, useCallback} from 'react';

/**
 * Hook for managing multi-select state and handlers
 * @param {Array} initialItems - Initial array of item IDs (optional)
 * @returns {Object} Multi-select state and handlers
 */
export const useMultiSelect = (initialItems = []) => {
  const [selectedItems, setSelectedItems] = useState(initialItems);

  /**
   * Toggle item selection
   */
  const toggleItemSelection = useCallback(itemId => {
    setSelectedItems(prev => {
      if (prev.includes(itemId)) {
        return prev.filter(id => id !== itemId);
      } else {
        return [...prev, itemId];
      }
    });
  }, []);

  /**
   * Handle long press - adds item to selection if not already selected
   */
  const handleLongPress = useCallback(
    itemId => {
      if (!selectedItems.includes(itemId)) {
        toggleItemSelection(itemId);
      }
    },
    [selectedItems, toggleItemSelection],
  );

  /**
   * Handle tap - toggles selection if already in selection mode
   */
  const handleTap = useCallback(
    itemId => {
      if (selectedItems.length > 0) {
        // If in selection mode, toggle selection
        toggleItemSelection(itemId);
      }
    },
    [selectedItems.length, toggleItemSelection],
  );

  /**
   * Clear all selections
   */
  const clearSelection = useCallback(() => {
    setSelectedItems([]);
  }, []);

  /**
   * Select all items from a list
   */
  const selectAll = useCallback(items => {
    const allIds = items.map(item => item.id || item);
    setSelectedItems(allIds);
  }, []);

  /**
   * Check if item is selected
   */
  const isSelected = useCallback(
    itemId => selectedItems.includes(itemId),
    [selectedItems],
  );

  return {
    selectedItems,
    isSelected,
    toggleItemSelection,
    handleLongPress,
    handleTap,
    clearSelection,
    selectAll,
    setSelectedItems, // For advanced use cases
  };
};

