import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const FilterBar = ({selectedFilter, setSelectedFilter, selectedPeriod}) => {
  return (
    <View style={styles.filterBar}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'Period' && styles.activeFilterButton,
        ]}
        onPress={() => setSelectedFilter('Period')}>
        <Text
          style={[
            styles.filterButtonText,
            selectedFilter === 'Period' && styles.activeFilterButtonText,
          ]}>
          {selectedPeriod}
        </Text>
        <Feather name="chevron-down" size={16} color={Colors.secondaryText} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'Overdue' && styles.activeFilterButton,
        ]}
        onPress={() => setSelectedFilter('Overdue')}>
        <Text
          style={[
            styles.filterButtonText,
            selectedFilter === 'Overdue' && styles.activeFilterButtonText,
          ]}>
          Overdue
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'Receipts' && styles.activeFilterButton,
        ]}
        onPress={() => setSelectedFilter('Receipts')}>
        <Text
          style={[
            styles.filterButtonText,
            selectedFilter === 'Receipts' && styles.activeFilterButtonText,
          ]}>
          34 Receipts
        </Text>
        <Feather name="chevron-down" size={16} color={Colors.secondaryText} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F8FA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  activeFilterButton: {
    borderColor: Colors.border,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondaryText,
  },
  activeFilterButtonText: {
    color: '#111',
  },
});

export default FilterBar;
