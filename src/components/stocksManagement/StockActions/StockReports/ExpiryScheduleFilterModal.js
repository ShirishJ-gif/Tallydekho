import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';

const ExpiryScheduleFilterModal = ({
  visible,
  onClose,
  warehouses,
  onWarehouseChange,
  selectedItemGroup,
  onItemGroupChange,
  onSave,
}) => {
  const [localWarehouses, setLocalWarehouses] = useState([]);
  const [localItemGroup, setLocalItemGroup] = useState(selectedItemGroup);
  const [isItemGroupDropdownOpen, setIsItemGroupDropdownOpen] = useState(false);
  const [isWarehouseDropdownOpen, setIsWarehouseDropdownOpen] = useState(false);

  const availableWarehouses = [
    'Echo Depot',
    'Sierra Storage',
    'Meniji warehouse',
    'Central Hub',
    'North Terminal',
    'South Complex',
  ];

  const itemGroupOptions = [
    'Electronics',
    'Clothing',
    'Food & Beverages',
    'Home & Garden',
    'Automotive',
  ];

  // Initialize local state when modal opens
  useEffect(() => {
    if (visible) {
      setLocalWarehouses(warehouses);
      setLocalItemGroup(selectedItemGroup);
    }
  }, [visible, warehouses, selectedItemGroup]);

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

  const toggleWarehouseDropdown = () => {
    setIsWarehouseDropdownOpen(!isWarehouseDropdownOpen);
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

  const renderWarehouseOptions = () => {
    if (!isWarehouseDropdownOpen) {
      return null;
    }

    return (
      <View style={styles.optionsBox}>
        <View style={styles.optionsContainer}>
          {availableWarehouses.map((warehouse, index) => {
            const isSelected = localWarehouses.includes(warehouse);
            return (
              <TouchableOpacity
                key={index}
                style={styles.optionRow}
                onPress={() => toggleWarehouse(warehouse)}>
                <View
                  style={[
                    styles.checkbox,
                    isSelected
                      ? {backgroundColor: '#10B981', borderColor: '#10B981'} // green if selected
                      : {backgroundColor: '#fff', borderColor: Colors.border}, // white if not selected
                  ]}>
                  {isSelected && (
                    <Feather name="check" size={14} color="#FFFFFF" />
                  )}
                </View>
                <Text style={styles.optionText}>{warehouse}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={onClose}
      title="Filter"
      scrollable={true}
      maxHeight="85%">
      <View style={styles.content}>
            {/* Warehouse Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Warehouse</Text>

              {/* Warehouse Selection Box */}
              <TouchableOpacity
                style={styles.chipBox}
                onPress={toggleWarehouseDropdown}>
                {localWarehouses.length === 0 ? (
                  <View style={styles.dropdownContent}>
                    <Text style={styles.placeholderText}>
                      Select warehouses
                    </Text>
                    <Feather
                      name={
                        isWarehouseDropdownOpen ? 'chevron-up' : 'chevron-down'
                      }
                      size={16}
                      color="#8F939E"
                    />
                  </View>
                ) : (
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
                )}
              </TouchableOpacity>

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
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: 10,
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
  placeholderText: {
    fontSize: 14,
    color: '#8F939E',
    fontStyle: 'italic',
  },
  dropdownContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    borderWidth: 1,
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
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom:6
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
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  buttonContainer: {
    paddingBottom: 10,
  },
  saveButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExpiryScheduleFilterModal;
