import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import {CustomBottomButton} from '../../../common';

const {width} = Dimensions.get('window');

const FastVsSlowMovingFilterModal = ({
  visible,
  onClose,
  onSave,
  selectedWarehouses,
  setSelectedWarehouses,
  selectedCosting,
  setSelectedCosting,
  selectedPeriod,
  setSelectedPeriod,
  customDay,
  setCustomDay,
}) => {
  const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [warehouseSearchText, setWarehouseSearchText] = useState('');

  // Warehouse data
  const warehouses = [
    {id: '1', name: 'Echo Depot'},
    {id: '2', name: 'Sierra Storage'},
    {id: '3', name: 'Meniji warehouse'},
  ];

  // Category options
  const categoryOptions = [
    {id: 'electronics', name: 'Electronics'},
    {id: 'clothing', name: 'Clothing'},
    {id: 'books', name: 'Books'},
    {id: 'home', name: 'Home & Garden'},
    {id: 'sports', name: 'Sports & Outdoors'},
  ];

  // Period options
  const periodOptions = [
    {id: '30D', label: '30D'},
    {id: '90D', label: '90D'},
    {id: 'custom', label: 'Custom'},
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
    onSave({
      warehouses: selectedWarehouses,
      category: selectedCosting,
      period: selectedPeriod,
      customDay: customDay,
    });
    onClose();
  }, [
    onSave,
    onClose,
    selectedWarehouses,
    selectedCosting,
    selectedPeriod,
    customDay,
  ]);

  const isWarehouseSelected = warehouseId =>
    selectedWarehouses.includes(warehouseId);

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Filter</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Feather name="x" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.content}
              showsVerticalScrollIndicator={false}>
              {/* Period Selector Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Period selector</Text>
                <View style={styles.periodSelectorContainer}>
                  {periodOptions.map((option, index) => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.periodOption,
                        selectedPeriod === option.id &&
                          styles.periodOptionSelected,
                        index === 0 && styles.periodOptionFirst,
                        index === periodOptions.length - 1 &&
                          styles.periodOptionLast,
                      ]}
                      onPress={() => setSelectedPeriod(option.id)}>
                      <Text
                        style={[
                          styles.periodOptionText,
                          selectedPeriod === option.id &&
                            styles.periodOptionTextSelected,
                        ]}>
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Custom Day Input */}
                {selectedPeriod === 'custom' && (
                  <View style={styles.customDayContainer}>
                    <TextInput
                      style={styles.customDayInput}
                      placeholder="Custom day"
                      value={customDay}
                      onChangeText={setCustomDay}
                      placeholderTextColor="#8F939E"
                    />
                  </View>
                )}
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

              {/* Category Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Category</Text>
                <TouchableOpacity
                  style={styles.dropdownButton}
                  onPress={() =>
                    setShowCategoryDropdown(!showCategoryDropdown)
                  }>
                  <Text style={styles.dropdownText}>
                    {selectedCosting === 'electronics'
                      ? 'Electronics'
                      : selectedCosting === 'clothing'
                      ? 'Clothing'
                      : selectedCosting === 'books'
                      ? 'Books'
                      : selectedCosting === 'home'
                      ? 'Home & Garden'
                      : selectedCosting === 'sports'
                      ? 'Sports & Outdoors'
                      : 'Select Category'}
                  </Text>
                  <Feather
                    name={showCategoryDropdown ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>

                {showCategoryDropdown && (
                  <View style={styles.dropdownContent}>
                    <ScrollView
                      style={styles.categoryList}
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}>
                      {categoryOptions.map(option => (
                        <TouchableOpacity
                          key={option.id}
                          style={styles.categoryItem}
                          onPress={() => {
                            setSelectedCosting(option.id);
                            setShowCategoryDropdown(false);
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
                          <Text style={styles.categoryName}>{option.name}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
        <CustomBottomButton buttonText="Save" onPress={handleSave} />
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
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
  // Period Selector Styles
  periodSelectorContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    overflow: 'hidden',
  },
  periodOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#F0F0F0',
  },
  periodOptionFirst: {
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7,
  },
  periodOptionLast: {
    borderRightWidth: 0,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
  },
  periodOptionSelected: {
    backgroundColor: '#FFFFFF',
  },
  periodOptionText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
  },
  periodOptionTextSelected: {
    color: '#333',
    fontWeight: '600',
  },
  customDayContainer: {
    marginTop: 8,
  },
  customDayInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },
  // Dropdown Styles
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
  categoryList: {
    maxHeight: 150,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  categoryName: {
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
});

export default FastVsSlowMovingFilterModal;
