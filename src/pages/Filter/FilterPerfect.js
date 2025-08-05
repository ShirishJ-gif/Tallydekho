import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableWithoutFeedback,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Checkbox} from 'react-native-paper';
import {RadioButton} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const FilterScreen3 = () => {
  const [selectedStock, setSelectedStock] = useState('yes');
  const [checked, setChecked] = React.useState(false);
  const [isCategoryOpen, setCategoryOpen] = useState(false);
  const [isWarehouseLocationOpen, setWarehouseLocationOpen] = useState(false);
  const [isLowStockOpen, setLowStockOpen] = useState(false);
  const [isAgedInventoryOpen, setAgedInventoryOpen] = useState(false);
  const [isFastMovingItemsOpen, setFastMovingItemsOpen] = useState(false);
  const [isVendorWiseFilterOpen, setVendorWiseFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    'Filter by date range',
  );
  const [selectedWarehouseLocation, setSelectedWarehouseLocation] =
    useState('Warehouse Location');
  const [selectedLowStock, setSelectedLowStock] = useState('Low stock');
  const [selectedAgedInventory, setSelectedAgedInventory] =
    useState('Aged inventory');
  const [selectedFastMovingItems, setSelectedFastMovingItems] =
    useState('Fast-Moving items');
  const [selectedVendorWiseFilter, setSelectedVendorWiseFilter] =
    useState('Vendor-Wise Filter');
  const [noStock, setNoStock] = useState(true); // Default to "Yes"

  const navigation = useNavigation();
  // Sample data for dropdowns
  const categories = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 90 Days',
    'Custom Range',
  ];
  const warehouseLocations = [
    'Location A',
    'Location B',
    'Location C',
    'Location D',
  ];
  const lowStockOptions = ['Below 10', 'Below 50', 'Below 100', 'Below 200'];
  const agedInventoryOptions = [
    'Over 30 Days',
    'Over 60 Days',
    'Over 90 Days',
    'Over 200 Days',
  ];
  const fastMovingItemsOptions = ['Top 10', 'Top 50', 'Top 100', 'Top 200'];
  const vendorWiseFilterOptions = [
    'Vendor A',
    'Vendor B',
    'Vendor C',
    'Vendor D',
  ];

  const handleCategorySelect = category => {
    setSelectedCategory(category);
    setCategoryOpen(false);
  };

  const handleWarehouseLocationSelect = location => {
    setSelectedWarehouseLocation(location);
    setWarehouseLocationOpen(false);
  };

  const handleLowStockSelect = stock => {
    setSelectedLowStock(stock);
    setLowStockOpen(false);
  };

  const handleAgedInventorySelect = inventory => {
    setSelectedAgedInventory(inventory);
    setAgedInventoryOpen(false);
  };

  const handleFastMovingItemsSelect = items => {
    setSelectedFastMovingItems(items);
    setFastMovingItemsOpen(false);
  };

  const handleVendorWiseFilterSelect = vendor => {
    setSelectedVendorWiseFilter(vendor);
    setVendorWiseFilterOpen(false);
  };

  const handleSearch = () => {
    // Add your search logic here
    console.log('Search button pressed with filters:', {
      category: selectedCategory,
      warehouseLocation: selectedWarehouseLocation,
      lowStock: selectedLowStock,
      agedInventory: selectedAgedInventory,
      fastMovingItems: selectedFastMovingItems,
      vendorWiseFilter: selectedVendorWiseFilter,
      noStock,
    });
  };

  return (
    <>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Filter</Text>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <Icon name="x" size={24} color="#6F7C97" />
          </TouchableOpacity>
        </View>

        {/* Scrollable Content */}
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Icon
              name="search"
              size={20}
              color="#6F7C97"
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Search by invoice or amount"
              style={styles.searchInput}
              placeholderTextColor={'#838F9A'}
            />
          </View>

          {/* Category Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setCategoryOpen(!isCategoryOpen)}>
              <Icon
                name="calendar"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>{selectedCategory}</Text>
              <Icon
                name={isCategoryOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isCategoryOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={categories}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleCategorySelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* Warehouse Location Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Warehouse Location</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setWarehouseLocationOpen(!isWarehouseLocationOpen)
              }>
              <Icon
                name="map-pin"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>
                {selectedWarehouseLocation}
              </Text>
              <Icon
                name={isWarehouseLocationOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isWarehouseLocationOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={warehouseLocations}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleWarehouseLocationSelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* Low Stock Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Low stock</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setLowStockOpen(!isLowStockOpen)}>
              <Icon
                name="alert-triangle"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>{selectedLowStock}</Text>
              <Icon
                name={isLowStockOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isLowStockOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={lowStockOptions}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleLowStockSelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* Aged Inventory Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Aged inventory</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setAgedInventoryOpen(!isAgedInventoryOpen)}>
              <Icon
                name="clock"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>{selectedAgedInventory}</Text>
              <Icon
                name={isAgedInventoryOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isAgedInventoryOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={agedInventoryOptions}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleAgedInventorySelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* Fast-Moving Items Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fast-Moving items</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setFastMovingItemsOpen(!isFastMovingItemsOpen)}>
              <Icon
                name="trending-up"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>{selectedFastMovingItems}</Text>
              <Icon
                name={isFastMovingItemsOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isFastMovingItemsOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={fastMovingItemsOptions}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleFastMovingItemsSelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* Vendor-Wise Filter Dropdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vendor-Wise Filter</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setVendorWiseFilterOpen(!isVendorWiseFilterOpen)}>
              <Icon
                name="user"
                size={20}
                color="#6F7C97"
                style={styles.dropdownIcon}
              />
              <Text style={styles.dropdownText}>
                {selectedVendorWiseFilter}
              </Text>
              <Icon
                name={isVendorWiseFilterOpen ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6F7C97"
              />
            </TouchableOpacity>
            {isVendorWiseFilterOpen && (
              <FlatList
                removeClippedSubviews={false}
                scrollEnabled={false}
                data={vendorWiseFilterOptions}
                keyExtractor={item => item}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => handleVendorWiseFilterSelect(item)}>
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
                style={styles.dropdownList}
              />
            )}
          </View>

          {/* No Stock Toggle */}
          <Text style={styles.sectionTitle}>No Stock</Text>
          <View style={styles.radioButtonContainer}>
            {/* Yes Option */}
            <View
              style={[
                styles.radioBorder,
                selectedStock === 'yes' && styles.selectedBorder, // Change border color when selected
              ]}>
              <RadioButton.Group
                onValueChange={value => setSelectedStock(value)}
                value={selectedStock}>
                <View style={styles.radioButtonRow}>
                  <RadioButton.Item
                    value="yes"
                    color="#16C47F"
                    mode="android"
                    rippleColor="transparent"
                  />
                  <Text>Yes</Text>
                </View>
              </RadioButton.Group>
            </View>

            <View
              style={[
                styles.radioBorder,
                selectedStock === 'no' && styles.selectedBorder, // Change border color when selected
              ]}>
              <RadioButton.Group
                onValueChange={value => setSelectedStock(value)}
                value={selectedStock}>
                <View style={styles.radioButtonRow}>
                  <RadioButton.Item
                    value="no"
                    mode="android"
                    rippleColor="transparent"
                    color={selectedStock === 'no' ? '#16C47F' : 'gray'}
                  />
                  <Text>No</Text>
                </View>
              </RadioButton.Group>
            </View>
          </View>
        </ScrollView>

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <View style={styles.checkboxContainer}>
            <TouchableWithoutFeedback onPress={() => setChecked(!checked)}>
              <View>
                <Checkbox
                  status={checked ? 'checked' : 'unchecked'}
                  color={checked ? '#2E7D32' : Colors.black}
                  uncheckedColor="#000"
                />
              </View>
            </TouchableWithoutFeedback>
            <Text style={styles.checkboxText}>Save as default</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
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
    paddingBottom: 80, // Extra padding to ensure content isn't hidden behind the footer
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
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  toggleButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  toggleButtonActive: {
    backgroundColor: '#28a745',
    borderColor: '#28a745',
  },
  toggleText: {
    fontSize: 14,
    color: '#333',
  },
  toggleTextActive: {
    color: Colors.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F4F5FA',
    position: 'absolute',
    borderWidth: 1,
    borderColor: Colors.border,
    bottom: 0,
    left: 0,
    right: 0,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 3,
    marginRight: 5,
  },
  checkboxText: {
    fontSize: 14,
    color: '#333',
  },
  radioButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  radioBorder: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 10,
    borderRadius: 20,
    marginRight: 10, // Adds space between buttons
    marginLeft: 0, // Aligns to the left
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedBorder: {
    borderColor: '#16C47F', // Changes border color when selected
  },
  searchButton: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchButtonText: {
    color: '#07624C',
    fontSize: 16,
  },
});

export default FilterScreen3;


// import React, {useState, useCallback} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   FlatList,
//   ScrollView,
//   Modal,
//   TouchableWithoutFeedback,
//   Pressable,
//   Dimensions,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import {Checkbox, RadioButton} from 'react-native-paper';
// import Colors from '../../utils/Colors'; // Adjust path as needed

// const {height} = Dimensions.get('window');

// const FilterModalThree = ({visible, onClose, onApply, initialFilters = {}}) => {
//   const [filters, setFilters] = useState({
//     category: initialFilters.category || 'Filter by date range',
//     warehouseLocation: initialFilters.warehouseLocation || 'Warehouse Location',
//     lowStock: initialFilters.lowStock || 'Low stock',
//     agedInventory: initialFilters.agedInventory || 'Aged inventory',
//     fastMovingItems: initialFilters.fastMovingItems || 'Fast-Moving items',
//     vendorWiseFilter: initialFilters.vendorWiseFilter || 'Vendor-Wise Filter',
//     noStock: initialFilters.noStock || 'yes',
//     saveAsDefault: initialFilters.saveAsDefault || false,
//     searchQuery: initialFilters.searchQuery || '',
//   });

//   const [openDropdown, setOpenDropdown] = useState(null); // Single state for dropdown visibility
//   const [searchQuery, setSearchQuery] = useState(filters.searchQuery);

//   // Dropdown options
//   const dropdownOptions = {
//     category: ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Custom Range'],
//     warehouseLocation: ['Location A', 'Location B', 'Location C', 'Location D'],
//     lowStock: ['Below 10', 'Below 50', 'Below 100', 'Below 200'],
//     agedInventory: [
//       'Over 30 Days',
//       'Over 60 Days',
//       'Over 90 Days',
//       'Over 200 Days',
//     ],
//     fastMovingItems: ['Top 10', 'Top 50', 'Top 100', 'Top 200'],
//     vendorWiseFilter: ['Vendor A', 'Vendor B', 'Vendor C', 'Vendor D'],
//   };

//   // Toggle dropdown
//   const toggleDropdown = useCallback(
//     dropdown => {
//       setOpenDropdown(openDropdown === dropdown ? null : dropdown);
//     },
//     [openDropdown],
//   );

//   // Handle dropdown selection
//   const handleSelect = useCallback((key, value) => {
//     setFilters(prev => ({...prev, [key]: value}));
//     setOpenDropdown(null);
//   }, []);

//   // Handle search input
//   const handleSearchInput = useCallback(text => {
//     setSearchQuery(text);
//     setFilters(prev => ({...prev, searchQuery: text}));
//   }, []);

//   // Handle radio button for noStock
//   const handleNoStockChange = useCallback(value => {
//     setFilters(prev => ({...prev, noStock: value}));
//   }, []);

//   // Handle checkbox for saveAsDefault
//   const handleSaveAsDefault = useCallback(() => {
//     setFilters(prev => ({...prev, saveAsDefault: !prev.saveAsDefault}));
//   }, []);

//   // Apply filters
//   const handleApplyFilters = useCallback(() => {
//     onApply(filters);
//     onClose();
//   }, [filters, onApply, onClose]);

//   // Reset filters
//   const handleResetFilters = useCallback(() => {
//     setFilters({
//       category: 'Filter by date range',
//       warehouseLocation: 'Warehouse Location',
//       lowStock: 'Low stock',
//       agedInventory: 'Aged inventory',
//       fastMovingItems: 'Fast-Moving items',
//       vendorWiseFilter: 'Vendor-Wise Filter',
//       noStock: 'yes',
//       saveAsDefault: false,
//       searchQuery: '',
//     });
//     setSearchQuery('');
//     setOpenDropdown(null);
//   }, []);

//   // Render dropdown
//   const renderDropdown = (key, label, icon) => (
//     <View style={styles.section}>
//       <Text style={styles.sectionTitle}>{label}</Text>
//       <TouchableOpacity
//         style={styles.dropdown}
//         onPress={() => toggleDropdown(key)}>
//         <Icon
//           name={icon}
//           size={20}
//           color="#6F7C97"
//           style={styles.dropdownIcon}
//         />
//         <Text style={styles.dropdownText}>{filters[key]}</Text>
//         <Icon
//           name={openDropdown === key ? 'chevron-up' : 'chevron-down'}
//           size={20}
//           color="#6F7C97"
//         />
//       </TouchableOpacity>
//       {openDropdown === key && (
//         <FlatList
//           data={dropdownOptions[key]}
//           keyExtractor={item => item}
//           renderItem={({item}) => (
//             <TouchableOpacity
//               style={styles.dropdownItem}
//               onPress={() => handleSelect(key, item)}>
//               <Text style={styles.dropdownItemText}>{item}</Text>
//             </TouchableOpacity>
//           )}
//           style={styles.dropdownList}
//         />
//       )}
//     </View>
//   );

//   return (
//     <Modal
//       visible={visible}
//       animationType="slide"
//       transparent={true}
//       onRequestClose={onClose}>
//       <TouchableWithoutFeedback onPress={onClose}>
//         <View style={styles.modalOverlay}>
//           <TouchableWithoutFeedback>
//             <View style={styles.modalContent}>
//               {/* Header */}
//               <View style={styles.header}>
//                 <Text style={styles.headerText}>Filter</Text>
//                 <TouchableOpacity onPress={onClose}>
//                   <Icon name="x" size={24} color="#6F7C97" />
//                 </TouchableOpacity>
//               </View>

//               {/* Search Bar */}
//               <View style={styles.searchContainer}>
//                 <Icon
//                   name="search"
//                   size={20}
//                   color="#6F7C97"
//                   style={styles.searchIcon}
//                 />
//                 <TextInput
//                   placeholder="Search by invoice or amount"
//                   style={styles.searchInput}
//                   placeholderTextColor="#838F9A"
//                   value={searchQuery}
//                   onChangeText={handleSearchInput}
//                 />
//               </View>

//               {/* Scrollable Filters */}
//               <ScrollView contentContainerStyle={styles.scrollContent}>
//                 {renderDropdown('category', 'Category', 'calendar')}
//                 {renderDropdown(
//                   'warehouseLocation',
//                   'Warehouse Location',
//                   'map-pin',
//                 )}
//                 {renderDropdown('lowStock', 'Low Stock', 'alert-triangle')}
//                 {renderDropdown('agedInventory', 'Aged Inventory', 'clock')}
//                 {renderDropdown(
//                   'fastMovingItems',
//                   'Fast-Moving Items',
//                   'trending-up',
//                 )}
//                 {renderDropdown(
//                   'vendorWiseFilter',
//                   'Vendor-Wise Filter',
//                   'user',
//                 )}

//                 {/* No Stock Radio Buttons */}
//                 <Text style={styles.sectionTitle}>No Stock</Text>
//                 <View style={styles.radioButtonContainer}>
//                   <View
//                     style={[
//                       styles.radioBorder,
//                       filters.noStock === 'yes' && styles.selectedBorder,
//                     ]}>
//                     <RadioButton.Group
//                       onValueChange={handleNoStockChange}
//                       value={filters.noStock}>
//                       <View style={styles.radioButtonRow}>
//                         <RadioButton.Item
//                           value="yes"
//                           color="#16C47F"
//                           mode="android"
//                           rippleColor="transparent"
//                         />
//                         <Text>Yes</Text>
//                       </View>
//                     </RadioButton.Group>
//                   </View>
//                   <View
//                     style={[
//                       styles.radioBorder,
//                       filters.noStock === 'no' && styles.selectedBorder,
//                     ]}>
//                     <RadioButton.Group
//                       onValueChange={handleNoStockChange}
//                       value={filters.noStock}>
//                       <View style={styles.radioButtonRow}>
//                         <RadioButton.Item
//                           value="no"
//                           color="#16C47F"
//                           mode="android"
//                           rippleColor="transparent"
//                         />
//                         <Text>No</Text>
//                       </View>
//                     </RadioButton.Group>
//                   </View>
//                 </View>
//               </ScrollView>

//               {/* Footer */}
//               <View style={styles.footer}>
//                 <View style={styles.checkboxContainer}>
//                   <Checkbox
//                     status={filters.saveAsDefault ? 'checked' : 'unchecked'}
//                     onPress={handleSaveAsDefault}
//                     color="#2E7D32"
//                     uncheckedColor="#000"
//                   />
//                   <Text style={styles.checkboxText}>Save as default</Text>
//                 </View>
//                 <View style={styles.footerButtons}>
//                   <TouchableOpacity
//                     style={styles.resetButton}
//                     onPress={handleResetFilters}>
//                     <Text style={styles.resetButtonText}>Reset</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     style={styles.searchButton}
//                     onPress={handleApplyFilters}>
//                     <Text style={styles.searchButtonText}>Apply</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>
//           </TouchableWithoutFeedback>
//         </View>
//       </TouchableWithoutFeedback>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     backgroundColor: Colors.white,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     maxHeight: height * 0.9,
//     paddingTop: 10,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: Colors.border,
//   },
//   headerText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   scrollContent: {
//     padding: 20,
//     paddingBottom: 100,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F4F5FA',
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginHorizontal: 20,
//     marginBottom: 20,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     height: 40,
//     color: '#333',
//   },
//   section: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 5,
//   },
//   dropdown: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.white,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 5,
//     padding: 10,
//   },
//   dropdownIcon: {
//     marginRight: 10,
//   },
//   dropdownText: {
//     flex: 1,
//     fontSize: 16,
//     color: Colors.secondaryText,
//   },
//   dropdownList: {
//     backgroundColor: Colors.white,
//     borderRadius: 5,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     marginTop: 5,
//     maxHeight: 200,
//     zIndex: 1000,
//   },
//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   dropdownItemText: {
//     fontSize: 16,
//     color: Colors.secondaryText,
//   },
//   radioButtonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   radioBorder: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     padding: 10,
//     borderRadius: 20,
//     marginRight: 10,
//   },
//   radioButtonRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   selectedBorder: {
//     borderColor: '#16C47F',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 12,
//     backgroundColor: '#F4F5FA',
//     borderTopWidth: 1,
//     borderTopColor: Colors.border,
//   },
//   checkboxContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   checkboxText: {
//     fontSize: 14,
//     color: '#333',
//   },
//   footerButtons: {
//     flexDirection: 'row',
//   },
//   resetButton: {
//     backgroundColor: Colors.white,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     marginRight: 10,
//   },
//   resetButtonText: {
//     color: '#666',
//     fontSize: 16,
//   },
//   searchButton: {
//     backgroundColor: Colors.white,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   searchButtonText: {
//     color: '#07624C',
//     fontSize: 16,
//   },
// });

// export default FilterModalThree;
