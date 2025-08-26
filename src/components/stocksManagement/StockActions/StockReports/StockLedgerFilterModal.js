import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const StockLedgerFilterModal = ({visible, onClose, onSave}) => {
  const [warehouses, setWarehouses] = useState([
    'Echo Depot',
    'Sierra Storage',
  ]);
  const [isTxnTypeExpanded, setIsTxnTypeExpanded] = useState(false);
  const [selectedTxnTypes, setSelectedTxnTypes] = useState([]);
  const [startDate, setStartDate] = useState('01/02/2025');
  const [endDate, setEndDate] = useState('01/02/2025');
  const [itemSkuSearch, setItemSkuSearch] = useState('');
  const [batchSerialSearch, setBatchSerialSearch] = useState('');

  const removeWarehouse = warehouseToRemove => {
    setWarehouses(
      warehouses.filter(warehouse => warehouse !== warehouseToRemove),
    );
  };

  const toggleTxnType = () => {
    setIsTxnTypeExpanded(!isTxnTypeExpanded);
  };

  const toggleTxnTypeSelection = txnType => {
    if (selectedTxnTypes.includes(txnType)) {
      setSelectedTxnTypes(selectedTxnTypes.filter(type => type !== txnType));
    } else {
      setSelectedTxnTypes([...selectedTxnTypes, txnType]);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filter</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Feather name="x" size={24} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}>
            {/* Date Range */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Date range</Text>
              <View style={styles.dateRangeContainer}>
                <View style={styles.dateInput}>
                  <Feather name="calendar" size={16} color="#8F939E" />
                  <Text style={styles.dateText}>{startDate}</Text>
                </View>
                <Text style={styles.dateSeparator}>To</Text>
                <View style={styles.dateInput}>
                  <Feather name="calendar" size={16} color="#8F939E" />
                  <Text style={styles.dateText}>{endDate}</Text>
                </View>
              </View>
            </View>

            {/* Warehouse */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Warehouse</Text>
              <View style={styles.warehouseBox}>
                <View style={styles.chipContainer}>
                  {warehouses.map((warehouse, index) => (
                    <View key={index} style={styles.chip}>
                      <Text style={styles.chipText}>{warehouse}</Text>
                      <TouchableOpacity
                        style={styles.chipRemove}
                        onPress={() => removeWarehouse(warehouse)}>
                        <Feather name="x" size={14} color="#8F939E" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Item/SKU */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Item/SKU</Text>
              <View style={styles.searchInput}>
                <Feather name="search" size={16} color="#8F939E" />
                <TextInput
                  placeholder="Search Product"
                  placeholderTextColor="#8F939E"
                  style={styles.inputField}
                  value={itemSkuSearch}
                  onChangeText={setItemSkuSearch}
                />
              </View>
            </View>

            {/* Batch/Serial */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Batch/Serial</Text>
              <View style={styles.searchInput}>
                <Feather name="search" size={16} color="#8F939E" />
                <TextInput
                  placeholder="Search Product"
                  placeholderTextColor="#8F939E"
                  style={styles.inputField}
                  value={batchSerialSearch}
                  onChangeText={setBatchSerialSearch}
                />
              </View>
            </View>

            {/* Txn Type */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Txn type</Text>
              <View style={styles.dropdownContainer}>
                <TouchableOpacity
                  style={styles.dropdownInput}
                  onPress={toggleTxnType}>
                  <Text
                    style={[
                      styles.dropdownPlaceholder,
                      selectedTxnTypes.length > 0 && styles.selectedPlaceholder,
                    ]}>
                    {selectedTxnTypes.length > 0
                      ? `${selectedTxnTypes.length} selected`
                      : 'Select Txn type'}
                  </Text>
                  <Feather
                    name={isTxnTypeExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#8F939E"
                  />
                </TouchableOpacity>
                {isTxnTypeExpanded && (
                  <View style={styles.checkboxList}>
                    {[
                      'Sales',
                      'Purchase',
                      'Transfer',
                      'Adjustment',
                      'Other',
                    ].map(txnType => (
                      <View key={txnType} style={styles.checkboxItem}>
                        <TouchableOpacity
                          style={[
                            styles.checkbox,
                            selectedTxnTypes.includes(txnType) &&
                              styles.checkedCheckbox,
                          ]}
                          onPress={() => toggleTxnTypeSelection(txnType)}>
                          {selectedTxnTypes.includes(txnType) && (
                            <Feather name="check" size={12} color="#FFFFFF" />
                          )}
                        </TouchableOpacity>
                        <Text style={styles.checkboxLabel}>{txnType}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </ScrollView>

          {/* Save Button */}
          <View
            style={{
              backgroundColor: 'white',
              borderColor: Colors.border,
              borderWidth: 1,
            }}>
            <TouchableOpacity style={styles.saveButton} onPress={onSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
    paddingBottom: 10,
    maxHeight: '86%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  closeButton: {
    padding: 4,
  },
  filterSection: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterLabel: {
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
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    gap: 8,
    backgroundColor: '#FFFFFF',
  },
  dateText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dateSeparator: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '500',
  },
  warehouseBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  chipText: {
    fontSize: 12,
    color: '#1A1A1A',
  },
  chipRemove: {
    padding: 2,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    gap: 8,
    backgroundColor: '#FFFFFF',
  },
  inputField: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
  },
  dropdownContainer: {
    gap: 1,
  },
  dropdownInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: '#8F939E',
  },
  selectedPlaceholder: {
    color: '#1A1A1A',
    fontWeight: '500',
  },
  checkboxList: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    gap: 10,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#07624C',
    borderColor: '#07624C',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  saveButton: {
    backgroundColor: '#07624C',
    marginHorizontal: 12,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StockLedgerFilterModal;
