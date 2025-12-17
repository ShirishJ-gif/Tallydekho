import React, {useState, useCallback , useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Keyboard,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import {Calendar} from 'react-native-calendars';

const {width} = Dimensions.get('window');

const ValuationSummaryFilterModal = ({
  visible,
  onClose,
  onSave,
  selectedDateRange,
  setSelectedDateRange,
  selectedWarehouses,
  setSelectedWarehouses,
  selectedCosting,
  setSelectedCosting,
}) => {
  const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);
  const [showCostingDropdown, setShowCostingDropdown] = useState(false);
  const [warehouseSearchText, setWarehouseSearchText] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  // Warehouse data
  const warehouses = [
    {id: '1', name: 'Echo Depot'},
    {id: '2', name: 'Sierra Storage'},
    {id: '3', name: 'Meniji warehouse'},
  ];

  // Costing options
  const costingOptions = [
    {id: 'fifo', name: 'FIFO'},
    {id: 'arange', name: 'Arange'},
  ];

  // Filtered warehouses based on search
  const filteredWarehouses = warehouses.filter(warehouse =>
    warehouse.name.toLowerCase().includes(warehouseSearchText.toLowerCase()),
  );

  const toggleWarehouseSelection = useCallback(
    warehouseId => {
      setSelectedWarehouses(prev => {
        if (prev.includes(warehouseId)) {
          return prev.filter(id => id !== warehouseId);
        } else {
          return [...prev, warehouseId];
        }
      });
    },
    [setSelectedWarehouses],
  );

  const handleSave = useCallback(() => {
    const defaultDateRange = getDefaultDateRange();
    onSave({
      dateRange: {
        startDate: selectedDateRange?.startDate || defaultDateRange.startDate,
        endDate: selectedDateRange?.endDate || defaultDateRange.endDate,
      },
      warehouses: selectedWarehouses,
      costing: selectedCosting,
    });
    onClose();
  }, [onSave, onClose, selectedDateRange, selectedWarehouses, selectedCosting]);

  const isWarehouseSelected = warehouseId =>
    selectedWarehouses.includes(warehouseId);

  const formatDateForDisplay = useCallback(dateString => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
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
        setSelectedDateRange(prev => ({...prev, startDate: formattedDate}));
      } else if (selectedDateField === 'to') {
        setSelectedDateRange(prev => ({...prev, endDate: formattedDate}));
      }

      setShowCalendar(false);
      setSelectedDateField(null);
    },
    [selectedDateField, setSelectedDateRange],
  );

  // Set default dates if not provided
  const getDefaultDateRange = () => {
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    return {
      startDate: selectedDateRange?.startDate || todayString,
      endDate: selectedDateRange?.endDate || todayString,
    };
  };

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () =>
      setIsKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener('keyboardDidHide', () =>
      setIsKeyboardVisible(false),
    );
    return () => {
      showSub?.remove();
      hideSub?.remove();
    };
  }, []);

  return (
    <>
      <CustomAnimatedModal
        visible={visible}
        onClose={onClose}
        title="Filter"
        scrollable={false}
        maxHeight={isKeyboardVisible ? '90%' : '85%'}
        statusBarTranslucent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{}}>
          <ScrollView
            style={styles.content}
            contentContainerStyle={[
              styles.scrollContent,
              isKeyboardVisible && styles.keyboardPadding,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled">
              {/* Date Range Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Date range</Text>
                <View style={styles.dateRangeContainer}>
                  <TouchableOpacity
                    style={styles.dateInput}
                    onPress={() => handleDatePress('from')}>
                    <Feather name="calendar" size={16} color="#8F939E" />
                    <Text style={styles.dateText}>
                      {formatDateForDisplay(getDefaultDateRange().startDate) ||
                        'From Date'}
                    </Text>
                  </TouchableOpacity>
                  <Text style={styles.toLabel}>To</Text>
                  <TouchableOpacity
                    style={styles.dateInput}
                    onPress={() => handleDatePress('to')}>
                    <Feather name="calendar" size={16} color="#8F939E" />
                    <Text style={styles.dateText}>
                      {formatDateForDisplay(getDefaultDateRange().endDate) ||
                        'To Date'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Warehouse Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Warehouse</Text>
                <TouchableOpacity
                  style={styles.dropdownButton}
                  onPress={() =>
                    setShowWarehouseDropdown(!showWarehouseDropdown)
                  }>
                  <Text style={styles.dropdownText}>Select warehouse</Text>
                  <Feather
                    name={showWarehouseDropdown ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>

                {showWarehouseDropdown && (
                  <View style={styles.dropdownContent}>
                    {/* Search Input */}
                    <View style={{padding: 6}}>
                      <View style={styles.searchContainer}>
                        <Feather name="search" size={16} color="#666" />
                        <TextInput
                          style={styles.searchInput}
                          placeholder="Search warehouse"
                          value={warehouseSearchText}
                          onChangeText={setWarehouseSearchText}
                          placeholderTextColor="#999"
                        />
                      </View>
                    </View>

                    {/* Warehouse List */}
                    <View style={styles.warehouseList}>
                      {filteredWarehouses.map(warehouse => (
                        <TouchableOpacity
                          key={warehouse.id}
                          style={styles.warehouseItem}
                          onPress={() =>
                            toggleWarehouseSelection(warehouse.id)
                          }>
                          <View style={styles.checkboxContainer}>
                            <View
                              style={[
                                styles.checkbox,
                                isWarehouseSelected(warehouse.id) &&
                                  styles.checkboxSelected,
                              ]}>
                              {isWarehouseSelected(warehouse.id) && (
                                <Feather name="check" size={12} color="#fff" />
                              )}
                            </View>
                          </View>
                          <Text style={styles.warehouseName}>
                            {warehouse.name}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
              </View>

              {/* Costing Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Costing</Text>
                <TouchableOpacity
                  style={styles.dropdownButton}
                  onPress={() => setShowCostingDropdown(!showCostingDropdown)}>
                  <Text style={styles.dropdownText}>
                    {selectedCosting === 'fifo' ? 'FIFO' : 'Arange'}
                  </Text>
                  <Feather
                    name={showCostingDropdown ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>

                {showCostingDropdown && (
                  <View style={styles.dropdownContent}>
                    <View style={styles.costingList}>
                      {costingOptions.map(option => (
                        <TouchableOpacity
                          key={option.id}
                          style={styles.costingItem}
                          onPress={() => {
                            setSelectedCosting(option.id);
                            setShowCostingDropdown(false);
                          }}>
                          <View style={styles.radioContainer}>
                            <View
                              style={[
                                styles.radioButton,
                                selectedCosting === option.id &&
                                  styles.radioButtonSelected,
                              ]}>
                              {selectedCosting === option.id && (
                                <View style={styles.radioDot} />
                              )}
                            </View>
                          </View>
                          <Text style={styles.costingName}>{option.name}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
              </View>
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
              <View style={{height: isKeyboardVisible ? 20 : 8}} />
          </ScrollView>
        </KeyboardAvoidingView>
      </CustomAnimatedModal>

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
  content: {
    paddingBottom: 10,
  },
  keyboardPadding: {
    paddingBottom: 240,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
  },
  dateRangeContainer: {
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
  dateText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
  },
  toLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 14,
    color: '#666',
  },
  dropdownContent: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F6F9FC',
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
    paddingVertical: 8,
  },
  warehouseList: {
    maxHeight: 250,
  },
  warehouseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#16C47F',
    borderColor: '#16C47F',
  },
  warehouseName: {
    fontSize: 14,
    color: '#333',
  },
  costingList: {
    maxHeight: 150,
  },
  costingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  costingName: {
    fontSize: 14,
    color: '#333',
  },
  costingContainer: {
    gap: 12,
  },
  costingDropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  costingText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  radioContainer: {
    gap: 12,
  },
  radioItem: {
    marginBottom: 8,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: '#16C47F',
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#16C47F',
  },
  radioLabel: {
    fontSize: 14,
    color: '#333',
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
  buttonContainer: {
    paddingBottom: 1,
   
  },
  saveButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:4
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ValuationSummaryFilterModal;
