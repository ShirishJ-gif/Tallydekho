import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import {CustomBottomButton} from '../../../common';
import CustomCalendar from '../../../common/Calendar';
import {Calendar} from 'react-native-calendars';

const TransferHistoryFilterModal = ({visible, onClose, onApplyFilters}) => {
  const [dateRange, setDateRange] = useState({startDate: null, endDate: null});
  const [sourceWarehouse, setSourceWarehouse] = useState('');
  const [destinationWarehouse, setDestinationWarehouse] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('In Transit');
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);

  const statusOptions = [
    {id: 'draft', label: 'Draft'},
    {id: 'in-transit', label: 'In Transit'},
    {id: 'received', label: 'Received'},
    {id: 'cancelled', label: 'Cancelled'},
  ];

  const warehouseOptions = [
    'Main Warehouse',
    'Central Hub',
    'North Branch',
    'South Depot',
    'West Storage',
    'East Facility',
    'Tech Warehouse',
    'Port Storage',
    'Metro Hub',
    'Suburban Depot',
    'Regional Center',
    'Local Storage',
  ];

  const handleStatusSelect = useCallback(status => {
    setSelectedStatus(status);
  }, []);

  const formatDateForDisplay = useCallback(dateString => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }, []);

  const handleDatePress = useCallback(field => {
    setSelectedDateField(field);
    setShowCalendar(true);
  }, []);

  const handleDateSelected = useCallback(
    day => {
      const selectedDate = new Date(day.dateString);
      const formattedDate = selectedDate.toISOString().split('T')[0]; // YYYY-MM-DD format

      if (selectedDateField === 'from') {
        setDateRange(prev => ({...prev, startDate: formattedDate}));
      } else if (selectedDateField === 'to') {
        setDateRange(prev => ({...prev, endDate: formattedDate}));
      }

      setShowCalendar(false);
      setSelectedDateField(null);
    },
    [selectedDateField],
  );

  const handleApplyFilters = useCallback(() => {
    const filters = {
      fromDate: dateRange.startDate,
      toDate: dateRange.endDate,
      sourceWarehouse,
      destinationWarehouse,
      status: selectedStatus,
    };
    onApplyFilters(filters);
    onClose();
  }, [
    dateRange,
    sourceWarehouse,
    destinationWarehouse,
    selectedStatus,
    onApplyFilters,
    onClose,
  ]);

  const handleReset = useCallback(() => {
    setDateRange({startDate: null, endDate: null});
    setSourceWarehouse('');
    setDestinationWarehouse('');
    setSelectedStatus('In Transit');
    setShowSourceDropdown(false);
    setShowDestinationDropdown(false);
  }, []);

  // Reset dropdowns when modal closes
  const handleClose = useCallback(() => {
    setShowSourceDropdown(false);
    setShowDestinationDropdown(false);
    onClose();
  }, [onClose]);

  return (
    <>
      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={handleClose}
        statusBarTranslucent={true}>
        <TouchableWithoutFeedback onPress={handleClose}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.modalContainer}>
                <View style={styles.header}>
                  <Text style={styles.headerTitle}>Filter</Text>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={handleClose}>
                    <Feather name="x" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <ScrollView
                  style={styles.content}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollContent}>
                  {/* Date Range Filter */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Date range</Text>
                    <View style={styles.dateInputGroup}>
                      <TouchableOpacity
                        style={styles.dateInput}
                        onPress={() => handleDatePress('from')}>
                        <Feather name="calendar" size={16} color="#8F939E" />
                        <Text style={styles.dateTextInput}>
                          {dateRange.startDate
                            ? formatDateForDisplay(dateRange.startDate)
                            : 'From Date'}
                        </Text>
                      </TouchableOpacity>
                      <Text style={styles.dateLabel}>To</Text>
                      <TouchableOpacity
                        style={styles.dateInput}
                        onPress={() => handleDatePress('to')}>
                        <Feather name="calendar" size={16} color="#8F939E" />
                        <Text style={styles.dateTextInput}>
                          {dateRange.endDate
                            ? formatDateForDisplay(dateRange.endDate)
                            : 'To Date'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Source Warehouse Filter */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Source WH</Text>
                    <TouchableOpacity
                      style={styles.dropdownField}
                      onPress={() =>
                        setShowSourceDropdown(!showSourceDropdown)
                      }>
                      <Text
                        style={[
                          styles.dropdownText,
                          !sourceWarehouse && styles.placeholderText,
                        ]}>
                        {sourceWarehouse || 'Select Category'}
                      </Text>
                      <Feather name="chevron-down" size={16} color="#8F939E" />
                    </TouchableOpacity>

                    {showSourceDropdown && (
                      <View style={styles.dropdownOptions}>
                        {warehouseOptions.map((warehouse, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.dropdownOption}
                            onPress={() => {
                              setSourceWarehouse(warehouse);
                              setShowSourceDropdown(false);
                            }}>
                            <Text style={styles.dropdownOptionText}>
                              {warehouse}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>

                  {/* Destination Warehouse Filter */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Destination WH</Text>
                    <TouchableOpacity
                      style={styles.dropdownField}
                      onPress={() =>
                        setShowDestinationDropdown(!showDestinationDropdown)
                      }>
                      <Text
                        style={[
                          styles.dropdownText,
                          !destinationWarehouse && styles.placeholderText,
                        ]}>
                        {destinationWarehouse || 'Select Category'}
                      </Text>
                      <Feather name="chevron-down" size={16} color="#8F939E" />
                    </TouchableOpacity>

                    {showDestinationDropdown && (
                      <View style={styles.dropdownOptions}>
                        {warehouseOptions.map((warehouse, index) => (
                          <TouchableOpacity
                            key={index}
                            style={styles.dropdownOption}
                            onPress={() => {
                              setDestinationWarehouse(warehouse);
                              setShowDestinationDropdown(false);
                            }}>
                            <Text style={styles.dropdownOptionText}>
                              {warehouse}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>

                  {/* Status Filter */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Status</Text>
                    <View style={styles.statusChipsContainer}>
                      {statusOptions.map(status => (
                        <TouchableOpacity
                          key={status.id}
                          style={[
                            styles.statusChip,
                            selectedStatus === status.label &&
                              styles.statusChipSelected,
                          ]}
                          onPress={() => handleStatusSelect(status.label)}>
                          <Text
                            style={[
                              styles.statusChipText,
                              selectedStatus === status.label &&
                                styles.statusChipTextSelected,
                            ]}>
                            {status.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
        <CustomBottomButton buttonText="Save" onPress={handleApplyFilters} />
      </Modal>

      {/* Calendar Modal */}
      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCalendar(false)}>
        <TouchableWithoutFeedback onPress={() => setShowCalendar(false)}>
          <View style={styles.calendarOverlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.calendarContainer}>
                <View style={styles.calendarHeader}>
                  <Text style={styles.calendarTitle}>
                    Select {selectedDateField === 'from' ? 'From' : 'To'} Date
                  </Text>
                  <TouchableOpacity
                    style={styles.calendarCloseButton}
                    onPress={() => setShowCalendar(false)}>
                    <Feather name="x" size={24} color="#666" />
                  </TouchableOpacity>
                </View>
                <Calendar
                  onDayPress={handleDateSelected}
                  markedDates={{
                    [new Date().toISOString().split('T')[0]]: {
                      selected: true,
                      selectedColor: '#16C47F',
                    },
                  }}
                  theme={{
                    backgroundColor: Colors.white,
                    calendarBackground: Colors.white,
                    textSectionTitleColor: '#9291A5',
                    todayTextColor: '#16C47F',
                    selectedDayBackgroundColor: '#16C47F',
                    selectedDayTextColor: Colors.white,
                    arrowColor: '#16C47F',
                    monthTextColor: '#1A1A1A',
                    indicatorColor: '#16C47F',
                    textDayFontWeight: '300',
                    textMonthFontWeight: 'bold',
                    textDayHeaderFontWeight: '300',
                    textDayFontSize: 16,
                    textMonthFontSize: 16,
                    textDayHeaderFontSize: 13,
                  }}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#f6f9fc',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  dateInputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 0,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
  },
  dateTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#111111',
    marginLeft: 8,
    paddingVertical: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  dateLabel: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '400',
    marginHorizontal: 0,
    minWidth: 20,
    textAlign: 'center',
  },
  dropdownField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 0,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
  },
  dropdownText: {
    fontSize: 14,
    color: '#666',
    paddingVertical: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
    textDecorationLine: 'none',
    textDecorationStyle: 'solid',
  },
  placeholderText: {
    color: '#8F939E',
  },
  dropdownOptions: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    maxHeight: 500,
    zIndex: 1000,
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#666',
  },
  statusChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 8,
    borderRadius: 10,
  },
  statusChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F4F5FA',
  },
  statusChipSelected: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusChipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '400',
  },
  statusChipTextSelected: {
    color: '#111',
    fontWeight: '500',
  },
  dateInputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  dateTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
  },
  dateLabel: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '500',
  },
  calendarOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    width: '90%',
    maxWidth: 350,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  calendarCloseButton: {
    padding: 4,
  },
});

export default TransferHistoryFilterModal;
