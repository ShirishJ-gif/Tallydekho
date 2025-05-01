import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {RadioButton} from 'react-native-paper';
import Colors from '../utils/Colors';

const FilterScreen3 = () => {
  const [itemName, setItemName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Select Category');
  const [isCategoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const categoryOptions = ['Electronics', 'Furniture', 'Groceries'];

  const [selectedSubCategory, setSelectedSubCategory] = useState('Select Subcategory');
  const [isSubCategoryDropdownOpen, setSubCategoryDropdownOpen] = useState(false);
  const subCategoryOptions = ['Mobile', 'Table', 'Fruits'];

  const [selectedFastMoving, setSelectedFastMoving] = useState('Select Fast-Moving');
  const [isFastMovingDropdownOpen, setFastMovingDropdownOpen] = useState(false);
  const fastMovingOptions = ['Yes', 'No'];

  const [selectedVendorWiseFilter, setSelectedVendorWiseFilter] = useState('Select Vendor');
  const [isVendorWiseFilterOpen, setVendorWiseFilterOpen] = useState(false);
  const vendorWiseFilterOptions = ['Vendor A', 'Vendor B', 'Vendor C'];

  const [noStock, setNoStock] = useState(false);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCategoryDropdownOpen(false);
  };

  const handleSubCategorySelect = (subcategory) => {
    setSelectedSubCategory(subcategory);
    setSubCategoryDropdownOpen(false);
  };

  const handleFastMovingSelect = (item) => {
    setSelectedFastMoving(item);
    setFastMovingDropdownOpen(false);
  };

  const handleVendorWiseFilterSelect = (item) => {
    setSelectedVendorWiseFilter(item);
    setVendorWiseFilterOpen(false);
  };

  const handleSearch = () => {
    console.log('Searching with filters:', {
      itemName,
      selectedCategory,
      selectedSubCategory,
      selectedFastMoving,
      selectedVendorWiseFilter,
      noStock,
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Icon name="arrow-left" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Item Filters</Text>
        <View style={{width: 24}} /> {/* Empty view to balance header space */}
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} style={styles.searchIcon} />
          <TextInput
            placeholder="Search by Item Name"
            value={itemName}
            onChangeText={setItemName}
            style={styles.searchInput}
          />
        </View>

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setCategoryDropdownOpen(!isCategoryDropdownOpen)}
          >
            <Icon name="grid" size={20} style={styles.dropdownIcon} />
            <Text style={styles.dropdownText}>{selectedCategory}</Text>
            <Icon
              name={isCategoryDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
            />
          </TouchableOpacity>
          {isCategoryDropdownOpen && (
            <FlatList
              style={styles.dropdownList}
              data={categoryOptions}
              keyExtractor={(item) => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => handleCategorySelect(item)}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        {/* Subcategory */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subcategory</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setSubCategoryDropdownOpen(!isSubCategoryDropdownOpen)}
          >
            <Icon name="layers" size={20} style={styles.dropdownIcon} />
            <Text style={styles.dropdownText}>{selectedSubCategory}</Text>
            <Icon
              name={isSubCategoryDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
            />
          </TouchableOpacity>
          {isSubCategoryDropdownOpen && (
            <FlatList
              style={styles.dropdownList}
              data={subCategoryOptions}
              keyExtractor={(item) => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => handleSubCategorySelect(item)}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        {/* Fast Moving */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fast-Moving Items</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setFastMovingDropdownOpen(!isFastMovingDropdownOpen)}
          >
            <Icon name="zap" size={20} style={styles.dropdownIcon} />
            <Text style={styles.dropdownText}>{selectedFastMoving}</Text>
            <Icon
              name={isFastMovingDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
            />
          </TouchableOpacity>
          {isFastMovingDropdownOpen && (
            <FlatList
              style={styles.dropdownList}
              data={fastMovingOptions}
              keyExtractor={(item) => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => handleFastMovingSelect(item)}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        {/* Vendor Wise Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vendor-Wise Filter</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setVendorWiseFilterOpen(!isVendorWiseFilterOpen)}
          >
            <Icon name="user" size={20} style={styles.dropdownIcon} />
            <Text style={styles.dropdownText}>{selectedVendorWiseFilter}</Text>
            <Icon
              name={isVendorWiseFilterOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
            />
          </TouchableOpacity>
          {isVendorWiseFilterOpen && (
            <FlatList
              style={styles.dropdownList}
              data={vendorWiseFilterOptions}
              keyExtractor={(item) => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => handleVendorWiseFilterSelect(item)}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        {/* No Stock */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>No Stock</Text>
          <View style={styles.radioButtonRow}>
            <RadioButton
              value="yes"
              status={noStock ? 'checked' : 'unchecked'}
              onPress={() => setNoStock(true)}
            />
            <Text>Yes</Text>

            <RadioButton
              value="no"
              status={!noStock ? 'checked' : 'unchecked'}
              onPress={() => setNoStock(false)}
            />
            <Text>No</Text>
          </View>
        </View>

        {/* Search Button */}
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    padding: 10,
  },
  dropdownIcon: {
    marginRight: 10,
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: Colors.secondaryText,
  },
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 5,
    maxHeight: 350,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  dropdownItemText: {
    fontSize: 16,
    color: Colors.secondaryText,
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButton: {
    backgroundColor: '#16C47F',
    paddingVertical: 15,
    borderRadius: 5,
    marginTop: 20,
    alignItems: 'center',
  },
  searchButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FilterScreen3;
