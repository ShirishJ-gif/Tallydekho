/**
 * Reusable Filter Dropdown Component
 * Standardized dropdown filter used across multiple screens
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const FilterDropdown = ({
  label,
  selectedItem,
  items = [],
  onSelect,
  onClear,
  placeholder = 'Select',
  disabled = false,
  keyExtractor = (item, index) => item?.id || item?.guid || index.toString(),
  renderItem = item => item?.name || item?.toString(),
  style,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSelect = item => {
    onSelect?.(item);
    setIsOpen(false);
  };

  const handleClear = () => {
    onClear?.();
    setIsOpen(false);
  };

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={[styles.button, disabled && styles.buttonDisabled]}
        onPress={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}>
        <Text style={styles.buttonText}>
          {selectedItem ? renderItem(selectedItem) : placeholder}
        </Text>
        <Feather
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={16}
          color="#666"
        />
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.dropdownPanel}>
          <FlatList
            data={items}
            keyExtractor={keyExtractor}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => handleSelect(item)}>
                <Text style={styles.dropdownText}>{renderItem(item)}</Text>
              </TouchableOpacity>
            )}
            ListFooterComponent={
              onClear ? (
                <TouchableOpacity
                  style={[styles.dropdownItem, styles.clearItem]}
                  onPress={handleClear}>
                  <Text style={[styles.dropdownText, styles.clearText]}>
                    Clear
                  </Text>
                </TouchableOpacity>
              ) : null
            }
            removeClippedSubviews={false}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#6F7C97',
    marginRight: 8,
  },
  dropdownPanel: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    marginTop: 4,
    maxHeight: 280,
    zIndex: 1000,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 13,
    color: '#111',
  },
  clearItem: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  clearText: {
    color: '#EF4444',
  },
});

export default FilterDropdown;

