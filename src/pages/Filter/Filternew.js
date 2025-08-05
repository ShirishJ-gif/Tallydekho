import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Switch,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RadioButton} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const DropdownButton = ({title, icon, selectedValue, onSelect}) => {
  return (
    <TouchableOpacity style={styles.dropdownButton} onPress={onSelect}>
      <View style={styles.dropdownContent}>
        {icon && (
          <Ionicons name={icon} size={18} color="#A0A3B1" style={styles.icon} />
        )}
        <Text style={styles.dropdownText}>
          {selectedValue || `Select ${title}`}
        </Text>
      </View>
      <Ionicons name="chevron-down" size={16} color="#A0A3B1" />
    </TouchableOpacity>
  );
};

const FilterScreenNew = ({visible, onClose}) => {
  const navigation = useNavigation();

  // State for filters
  const [filters, setFilters] = useState({
    category: '',
    warehouseLocation: '',
    lowStock: '',
    agedInventory: '',
    fastMovingItems: '',
    vendorWiseFilter: '',
    noStock: 'yes',
    saveAsDefault: false,
  });

  useEffect(() => {
    // Load previously used filters from AsyncStorage
    const loadFilters = async () => {
      try {
        const storedFilters = await AsyncStorage.getItem('filters');
        if (storedFilters) {
          setFilters(JSON.parse(storedFilters));
        }
      } catch (error) {
        console.error('Failed to load filters:', error);
      }
    };
    loadFilters();
  }, []);

  const handleApplyFilters = async () => {
    try {
      await AsyncStorage.setItem('filters', JSON.stringify(filters)); // Save filters
      onClose();
    } catch (error) {
      console.error('Failed to save filters:', error);
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Filter</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={24} color="#A0A3B1" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#A0A3B1" />
          <TextInput
            placeholder="Search by invoice or amounts"
            placeholderTextColor="black"
            style={styles.searchInput}
          />
        </View>

        {/* Scrollable Filter Options */}
        <ScrollView style={styles.scrollView}>
          {[
            {key: 'category', label: 'Category'},
            {key: 'warehouseLocation', label: 'Warehouse Location'},
            {key: 'lowStock', label: 'Low Stock'},
            {key: 'agedInventory', label: 'Aged Inventory'},
            {key: 'fastMovingItems', label: 'Fast-Moving Items'},
            {key: 'vendorWiseFilter', label: 'Vendor-Wise Filter'},
          ].map((item, index) => (
            <View key={index}>
              <Text style={styles.label}>{item.label}</Text>
              <DropdownButton
                title={item.label}
                selectedValue={filters[item.key]}
                onSelect={() => {
                  // Implement selection logic here (e.g., open a selection modal)
                  setFilters({...filters, [item.key]: 'Selected Value'});
                }}
              />
            </View>
          ))}

          {/* No Stock Selection - Displaying in Two Containers */}
          <Text style={styles.label}>No Stock</Text>
          <View style={styles.radioContainer}>
            <View style={styles.radioBox}>
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  filters.noStock === 'yes' && styles.radioSelected,
                ]}
                onPress={() => setFilters({...filters, noStock: 'yes'})}>
                <Text>Yes</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.radioBox}>
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  filters.noStock === 'no' && styles.radioSelected,
                ]}
                onPress={() => setFilters({...filters, noStock: 'no'})}>
                <Text>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Save as Default Toggle & Search Button */}
        <View style={styles.footer}>
          <View style={styles.switchContainer}>
            <Switch
              value={filters.saveAsDefault}
              onValueChange={value =>
                setFilters({...filters, saveAsDefault: value})
              }
            />
            <Text style={styles.switchText}>Save as default</Text>
          </View>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleApplyFilters}>
            <Text style={styles.searchText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownText: {
    color: '#A0A3B1',
  },
  icon: {
    marginRight: 8,
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  radioBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 10,
    marginHorizontal: 5,
  },
  radioButton: {
    padding: 10,
  },
  radioSelected: {
    backgroundColor: '#D0F0C0',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 8,
  },
  searchText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});

export default FilterScreenNew;
