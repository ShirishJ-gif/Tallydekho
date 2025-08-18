import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';

const ExpiryScheduleFilterModal = ({
  visible,
  onClose,
  warehouses,
  onWarehouseChange,
  selectedItemGroup,
  onItemGroupChange,
  onSave,
}) => {
  const [localWarehouses, setLocalWarehouses] = useState(warehouses);
  const [localItemGroup, setLocalItemGroup] = useState(selectedItemGroup);
  const [isItemGroupDropdownOpen, setIsItemGroupDropdownOpen] = useState(false);

  const availableWarehouses = [
    'Echo Depot',
    'Sierra Storage',
    'Meniji warehouse',
  ];

  const itemGroupOptions = [
    'Electronics',
    'Clothing',
    'Food & Beverages',
    'Home & Garden',
    'Automotive',
  ];

  const toggleWarehouse = warehouse => {
    if (localWarehouses.includes(warehouse)) {
      setLocalWarehouses(localWarehouses.filter(w => w !== warehouse));
    } else {
      setLocalWarehouses([...localWarehouses, warehouse]);
    }
  };

  const removeWarehouse = warehouseToRemove => {
    setLocalWarehouses(
      localWarehouses.filter(warehouse => warehouse !== warehouseToRemove),
    );
  };

  const toggleItemGroupDropdown = () => {
    setIsItemGroupDropdownOpen(!isItemGroupDropdownOpen);
  };

  const selectItemGroup = itemGroup => {
    setLocalItemGroup(itemGroup);
    setIsItemGroupDropdownOpen(false);
  };

  const handleSave = () => {
    onWarehouseChange(localWarehouses);
    onItemGroupChange(localItemGroup);
    onSave();
    onClose();
  };

  const renderWarehouseChips = () => (
    <View style={styles.chipBox}>
      <View style={styles.chipContainer}>
        {localWarehouses.map((warehouse, index) => (
          <View key={index} style={styles.chip}>
            <Text style={styles.chipText}>{warehouse}</Text>
            <TouchableOpacity
              style={styles.chipRemove}
              onPress={() => removeWarehouse(warehouse)}>
              <Feather name="x" size={12} color="#1A1A1A" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );

  const renderWarehouseOptions = () => (
    <View style={styles.optionsBox}>
      <View style={styles.optionsContainer}>
        {availableWarehouses.map((warehouse, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionRow}
            onPress={() => toggleWarehouse(warehouse)}>
            <View style={styles.checkbox}>
              {localWarehouses.includes(warehouse) && (
                <Feather name="check" size={14} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.optionText}>{warehouse}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Filter</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Feather name="x" size={24} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}>
            {/* Warehouse Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Warehouse</Text>
              {renderWarehouseChips()}
              {renderWarehouseOptions()}
            </View>

            {/* Item Group Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Item Group</Text>
              <TouchableOpacity
                style={styles.dropdownInput}
                onPress={toggleItemGroupDropdown}>
                <Text style={styles.dropdownPlaceholder}>
                  {localItemGroup || 'Select Item Group'}
                </Text>
                <Feather
                  name={isItemGroupDropdownOpen ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#8F939E"
                />
              </TouchableOpacity>

              {isItemGroupDropdownOpen && (
                <View style={styles.dropdownOptions}>
                  {itemGroupOptions.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownOption}
                      onPress={() => selectItemGroup(option)}>
                      <Text style={styles.dropdownOptionText}>{option}</Text>
                      {localItemGroup === option && (
                        <Feather name="check" size={16} color="#10B981" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </ScrollView>

          {/* Save Button */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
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
    width: '100%',
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
  },
  section: {
    marginVertical: 6,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  chipBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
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
  optionsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
  },
  optionsContainer: {
    gap: 12,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dropdownInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 8,
    maxHeight: 500,
    overflow: 'hidden',
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  footer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  saveButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExpiryScheduleFilterModal;
