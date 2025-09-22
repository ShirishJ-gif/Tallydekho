import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {FinancialMetricsSection} from '../../financial';
import Colors from '../../../utils/Colors';
import CustomCalendar from '../../common/Calender';

const TopSection = ({
  selectedPeriod,
  setSelectedPeriod,
  selectedStatus,
  setSelectedStatus,
  cards,
  handleCardPress,
}) => {
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  return (
    <TouchableWithoutFeedback onPress={() => setShowStatusDropdown(false)}>
      <View style={styles.topSection}>
        <View style={styles.filterSection}>
          <CustomCalendar
            label="Period"
            style={styles.filterButton}
            width="auto"
            onDateRangeChange={({startDate, endDate}) => {
              console.log(
                'Calendar callback - startDate:',
                startDate,
                'endDate:',
                endDate,
              );

              if (startDate && endDate) {
                // Date range selection
                setSelectedPeriod(`${startDate} to ${endDate}`);
              } else if (startDate && !endDate) {
                // Single date selection
                setSelectedPeriod(startDate);
              } else if (!startDate && !endDate) {
                // Reset to default when both dates are null (cancel pressed)
                setSelectedPeriod('June 25');
              }
            }}
          />

          <View style={styles.statusFilterContainer}>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setShowStatusDropdown(!showStatusDropdown)}>
              <Text style={styles.filterText}>{selectedStatus}</Text>
              <Feather
                name={showStatusDropdown ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#6B7280"
              />
            </TouchableOpacity>

            {/* Status Dropdown */}
            {showStatusDropdown && (
              <View style={styles.dropdownContainer}>
                {['All', 'Paid', 'Unpaid'].map(option => (
                  <TouchableOpacity
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedStatus(option);
                      setShowStatusDropdown(false);
                    }}>
                    <Text style={styles.dropdownText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Financial Metrics Section with Swipable Cards */}
        <FinancialMetricsSection cards={cards} onCardPress={handleCardPress} />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    paddingBottom: 30,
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
    backgroundColor: '#F6F8FA',
    borderWidth: 1,
    borderColor: Colors.border,
    minWidth: 90,
    justifyContent: 'space-between',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  statusFilterContainer: {
    position: 'relative',
  },
  dropdownContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 120,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '400',
  },
});

export default TopSection;
