import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {FinancialMetricsSection} from '../../financial';
import Colors from '../../../utils/Colors';

const TopSection = ({
  selectedPeriod,
  setSelectedPeriod,
  selectedStatus,
  setSelectedStatus,
  cards,
  handleCardPress,
}) => {
  return (
    <View style={styles.topSection}>
      <View style={styles.filterSection}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setSelectedPeriod('June 25')}>
          <Text style={styles.filterText}>{selectedPeriod}</Text>
          <Feather name="chevron-down" size={16} color="#6B7280" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setSelectedStatus('Status')}>
          <Text style={styles.filterText}>{selectedStatus}</Text>
          <Feather name="chevron-down" size={16} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Financial Metrics Section with Swipable Cards */}
      <FinancialMetricsSection cards={cards} onCardPress={handleCardPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
  },
  filterSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    paddingLeft: 0,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
});

export default TopSection;
