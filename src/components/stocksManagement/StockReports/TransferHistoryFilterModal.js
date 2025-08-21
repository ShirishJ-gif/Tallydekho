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
import Colors from '../../../utils/Colors';
import DateRange from '../../common/DateRange';

const TransferHistoryFilterModal = ({visible, onClose, onApplyFilters}) => {
  const [fromDate, setFromDate] = useState('01/02/2025');
  const [toDate, setToDate] = useState('01/02/2025');
  const [sourceWarehouse, setSourceWarehouse] = useState('');
  const [destinationWarehouse, setDestinationWarehouse] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('In Transit');
  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);

  const statusOptions = [
    {id: 'draft', label: 'Draft'},
    {id: 'in-transit', label: 'In Transit'},
    {id: 'received', label: 'Received'},
    {id: 'cancelled', label: 'Cancelled'},
  ];

  const warehouseOptions = [
    'Jaipur Delhi',
    'Mumbai Central',
    'Bangalore South',
    'Hyderabad Central',
    'Kolkata East',
    'Chennai Central',
    'Pune Hub',
  ];

  const handleStatusSelect = useCallback(status => {
    setSelectedStatus(status);
  }, []);

  const handleApplyFilters = useCallback(() => {
    const filters = {
      fromDate,
      toDate,
      sourceWarehouse,
      destinationWarehouse,
      status: selectedStatus,
    };
    onApplyFilters(filters);
    onClose();
  }, [
    fromDate,
    toDate,
    sourceWarehouse,
    destinationWarehouse,
    selectedStatus,
    onApplyFilters,
    onClose,
  ]);

  const handleReset = useCallback(() => {
    setFromDate('01/02/2025');
    setToDate('01/02/2025');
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
                    <View style={styles.dateInput}>
                      <Feather name="calendar" size={16} color="#8F939E" />
                      <TextInput
                        style={styles.dateTextInput}
                        value={fromDate}
                        onChangeText={setFromDate}
                        placeholder="DD/MM/YYYY"
                        placeholderTextColor="#8F939E"
                      />
                    </View>
                    <Text style={styles.dateLabel}>To</Text>
                    <View style={styles.dateInput}>
                      <Feather name="calendar" size={16} color="#8F939E" />
                      <TextInput
                        style={styles.dateTextInput}
                        value={toDate}
                        onChangeText={setToDate}
                        placeholder="DD/MM/YYYY"
                        placeholderTextColor="#8F939E"
                      />
                    </View>
                  </View>
                </View>

                {/* Source Warehouse Filter */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Source WH</Text>
                  <TouchableOpacity
                    style={styles.dropdownField}
                    onPress={() => setShowSourceDropdown(!showSourceDropdown)}>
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

              {/* Bottom Actions */}
              <View style={styles.bottomActions}>
                <TouchableOpacity
                  style={styles.resetButton}
                  onPress={handleReset}>
                  <Text style={styles.resetButtonText}>Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={handleApplyFilters}>
                  <Text style={styles.applyButtonText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  scrollContent: {
    paddingBottom: 20,
    paddingTop: 8,
  },
  section: {
    marginBottom: 16,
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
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
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 12,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    backgroundColor: '#07624C',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TransferHistoryFilterModal;
