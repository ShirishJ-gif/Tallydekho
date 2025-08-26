import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const WarehouseSettings = ({onAddWarehouse, newWarehouse}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [warehouses, setWarehouses] = useState([
    {
      id: 1,
      name: 'Evermore Distribution',
      location: 'New Delhi, India',
      code: 'JPR-MAIN',
      isExpanded: false,
      cycleCountFrequency: 'Weekly',
      autoArchiveLayer: '24',
    },
    {
      id: 2,
      name: 'Brightstar Logistics',
      location: 'New Delhi, India',
      code: 'BSL-001',
      isExpanded: false,
      cycleCountFrequency: 'Monthly',
      autoArchiveLayer: '12',
    },
    {
      id: 3,
      name: 'Clearview Supply',
      location: 'New Delhi, India',
      code: 'CVS-002',
      isExpanded: false,
      cycleCountFrequency: 'Weekly',
      autoArchiveLayer: '18',
    },
  ]);

  // Add new warehouse when it's provided
  React.useEffect(() => {
    if (newWarehouse) {
      setWarehouses(prev => [...prev, newWarehouse]);
    }
  }, [newWarehouse]);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleWarehouseExpanded = warehouseId => {
    setWarehouses(
      warehouses.map(warehouse =>
        warehouse.id === warehouseId
          ? {...warehouse, isExpanded: !warehouse.isExpanded}
          : warehouse,
      ),
    );
  };

  const updateWarehouseField = (warehouseId, field, value) => {
    setWarehouses(
      warehouses.map(warehouse =>
        warehouse.id === warehouseId
          ? {...warehouse, [field]: value}
          : warehouse,
      ),
    );
  };

  const handleAddWarehouse = newWarehouse => {
    setWarehouses([...warehouses, newWarehouse]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Feather name="home" size={20} color="#6F7C97" />
          </View>
          <Text style={styles.headerTitle}>Warehouse</Text>
        </View>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#8F939E"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          {warehouses.map(warehouse => (
            <View key={warehouse.id} style={styles.warehouseItem}>
              <TouchableOpacity
                style={styles.warehouseHeader}
                onPress={() => toggleWarehouseExpanded(warehouse.id)}>
                <View style={styles.warehouseHeaderLeft}>
                  <View style={styles.warehouseIconContainer}>
                    <Feather name="home" size={16} color="#fff" />
                  </View>
                  <View style={styles.warehouseInfo}>
                    <Text style={styles.warehouseName}>{warehouse.name}</Text>
                    <Text style={styles.warehouseLocation}>
                      {warehouse.location}
                    </Text>
                  </View>
                </View>
                <Feather
                  name={warehouse.isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#8F939E"
                />
              </TouchableOpacity>

              {warehouse.isExpanded && (
                <View style={styles.warehouseDetails}>
                  <View style={styles.inputRow}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>Code</Text>
                      <TextInput
                        style={styles.input}
                        value={warehouse.code}
                        onChangeText={value =>
                          updateWarehouseField(warehouse.id, 'code', value)
                        }
                        placeholder="Warehouse Code"
                      />
                    </View>
                  </View>

                  <View style={styles.inputRow}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>Cycle-count frequency</Text>
                      <View style={styles.combinedInput}>
                        <Text style={styles.dropdownText}>
                          {warehouse.cycleCountFrequency}
                        </Text>
                        <Feather
                          name="chevron-down"
                          size={16}
                          color="#8F939E"
                        />
                      </View>
                    </View>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>
                        Auto-archive layer older than
                      </Text>
                      <View style={styles.combinedInput}>
                        <TextInput
                          style={styles.numberInput}
                          value={warehouse.autoArchiveLayer}
                          onChangeText={value =>
                            updateWarehouseField(
                              warehouse.id,
                              'autoArchiveLayer',
                              value,
                            )
                          }
                          keyboardType="numeric"
                          placeholder="12"
                        />
                        <Feather
                          name="chevron-down"
                          size={16}
                          color="#8F939E"
                        />
                        <View style={styles.separator} />
                        <Text style={styles.unitText}>Months</Text>
                      </View>
                    </View>
                  </View>
                </View>
              )}
            </View>
          ))}

          <TouchableOpacity style={styles.addButton} onPress={onAddWarehouse}>
            <Text style={styles.addButtonText}>Add Warehouse</Text>
            <Feather name="plus" size={18} color="black" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  warehouseItem: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    overflow: 'hidden',
  },
  warehouseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
  },
  warehouseHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  warehouseIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#13A76D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  warehouseInfo: {
    flex: 1,
  },
  warehouseName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  warehouseLocation: {
    fontSize: 12,
    color: '#8F939E',
    marginTop: 2,
  },
  warehouseDetails: {
    padding: 12,
    gap: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 16,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#1A1A1A',
    backgroundColor: '#FFFFFF',
  },
  combinedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  numberInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    padding: 0,
  },
  unitText: {
    fontSize: 14,
    color: '#8F939E',
    marginLeft: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  separator: {
    width: 1,
    height: 20,
    backgroundColor: Colors.border,
    marginHorizontal: 8,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E9EEF7',
    paddingVertical: 12,
    borderRadius: 6,
    gap: 8,
  },
  addButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default WarehouseSettings;
