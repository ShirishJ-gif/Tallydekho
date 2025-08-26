import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  Modal,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../../../common/Header';
import Colors from '../../../../utils/Colors';

const FilterButton = ({icon, title, onPress}) => (
  <TouchableOpacity
    style={styles.filterButton}
    onPress={onPress}
    activeOpacity={0.7}>
    <Feather name={icon} size={16} color="#666" />
    <Text style={styles.filterButtonText}>{title}</Text>
    <Feather name="chevron-down" size={16} color="#666" />
  </TouchableOpacity>
);

const ProductItem = ({item, isSelected, onToggleSelection}) => (
  <View style={styles.productItem}>
    <TouchableOpacity
      style={[styles.checkbox, isSelected && styles.checkboxSelected]}
      onPress={() => onToggleSelection(item.id)}>
      {isSelected && <Feather name="check" size={16} color="#FFF" />}
    </TouchableOpacity>

    <View style={styles.productIcon}>
      <Feather name="package" size={20} color="#FFF" />
    </View>

    <View style={styles.productInfo}>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productId}>{item.id}</Text>
    </View>

    <Text style={styles.quantity}>{item.quantity}</Text>
  </View>
);

const StockBarcode = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);
  const [showGroupDropdown, setShowGroupDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Filter states
  const [warehouseFilter, setWarehouseFilter] = useState([]);
  const [groupFilter, setGroupFilter] = useState([]);
  const [statusFilter, setStatusFilter] = useState([]);

  // Dummy data for products
  const [products] = useState([
    {id: 'PRD-1002-ABC', name: 'Black JBL', quantity: 245},
    {id: 'PRD-1003-DEF', name: 'White JBL', quantity: 189},
    {id: 'PRD-1004-GHI', name: 'Red JBL', quantity: 156},
    {id: 'PRD-1005-JKL', name: 'Blue JBL', quantity: 234},
    {id: 'PRD-1006-MNO', name: 'Green JBL', quantity: 98},
    {id: 'PRD-1007-PQR', name: 'Yellow JBL', quantity: 167},
    {id: 'PRD-1008-STU', name: 'Purple JBL', quantity: 145},
    {id: 'PRD-1009-VWX', name: 'Orange JBL', quantity: 223},
  ]);

  const toggleSelection = productId => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedItems(newSelected);
  };

  const handleAddToPrintQueue = () => {
    if (selectedItems.size > 0) {
      navigation.navigate('print', {
        queueItems: products.filter(product => selectedItems.has(product.id)),
      });
    } else {
      // Show alert if no items are selected
      Alert.alert(
        'No Items Selected',
        'Please select at least one item to add to the print queue.',
      );
    }
  };

  const addFilter = (filterType, value) => {
    switch (filterType) {
      case 'warehouse':
        if (!warehouseFilter.includes(value)) {
          setWarehouseFilter([...warehouseFilter, value]);
        }
        break;
      case 'group':
        if (!groupFilter.includes(value)) {
          setGroupFilter([...groupFilter, value]);
        }
        break;
      case 'status':
        if (!statusFilter.includes(value)) {
          setStatusFilter([...statusFilter, value]);
        }
        break;
    }
  };

  const removeFilter = (filterType, value) => {
    switch (filterType) {
      case 'warehouse':
        setWarehouseFilter(warehouseFilter.filter(item => item !== value));
        break;
      case 'group':
        setGroupFilter(groupFilter.filter(item => item !== value));
        break;
      case 'status':
        setStatusFilter(statusFilter.filter(item => item !== value));
        break;
    }
  };

  const renderFilterChips = (filters, filterType, onRemove) => (
    <View style={styles.chipContainer}>
      {filters.map((filter, index) => (
        <View key={index} style={styles.chip}>
          <Text style={styles.chipText}>{filter}</Text>
          <TouchableOpacity
            style={styles.chipRemove}
            onPress={() => onRemove(filterType, filter)}>
            <Feather name="x" size={12} color="#1A1A1A" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const filteredProducts = products.filter(
    product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <View style={styles.container}>
        {/* Custom Header */}
        <Header
          title="Barcode"
          leftIcon="chevron-left"
          onLeftPress={() => navigation.goBack()}
        />

        {/* Filter Section */}
        <View style={styles.filterSection}>
          <View style={styles.filterButtons}>
            <FilterButton
              icon="home"
              title="Period"
              onPress={() => setShowWarehouseDropdown(!showWarehouseDropdown)}
            />
            <FilterButton
              icon="layers"
              title="Group"
              onPress={() => setShowGroupDropdown(!showGroupDropdown)}
            />
            <FilterButton
              icon="check-circle"
              title="Status"
              onPress={() => setShowStatusDropdown(!setShowStatusDropdown)}
            />
          </View>

          {/* Filter Chips */}
          {(warehouseFilter.length > 0 ||
            groupFilter.length > 0 ||
            statusFilter.length > 0) && (
            <View style={styles.chipsSection}>
              {warehouseFilter.length > 0 &&
                renderFilterChips(warehouseFilter, 'warehouse', removeFilter)}
              {groupFilter.length > 0 &&
                renderFilterChips(groupFilter, 'group', removeFilter)}
              {statusFilter.length > 0 &&
                renderFilterChips(statusFilter, 'status', removeFilter)}
            </View>
          )}
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#8F939E"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Product List */}
        <FlatList
          data={filteredProducts}
          removeClippedSubviews={false}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <ProductItem
              item={item}
              isSelected={selectedItems.has(item.id)}
              onToggleSelection={toggleSelection}
            />
          )}
          style={styles.productList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Print Queue Button Section */}
      <View style={styles.printQueueSection}>
        <TouchableOpacity
          style={styles.printQueueButton}
          onPress={handleAddToPrintQueue}
          activeOpacity={0.8}>
          <Text style={styles.printQueueButtonText}>Add to Print Queue</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },

  // Filter Section
  filterSection: {
    marginHorizontal: 8,
    marginTop: 10,
    borderRadius: 12,
  },

  filterButtons: {
    flexDirection: 'row',
    gap: 12,
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },

  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },

  // Search Section
  searchSection: {
    backgroundColor: Colors.white,
    marginHorizontal: 8,
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111111',
  },

  // Product List
  productList: {
    flex: 1,
    marginHorizontal: 10,
    marginTop: 10,
  },

  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  checkboxSelected: {
    backgroundColor: '#16C47F',
    borderColor: '#16C47F',
  },

  productIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 4,
  },

  productId: {
    fontSize: 14,
    color: '#666',
  },

  quantity: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111111',
  },

  // Print Queue Button Section
  printQueueSection: {
    backgroundColor: Colors.white,
    marginTop: 10,
    borderRadius: 12,
    padding: 16,
  },

  // Print Queue Button
  printQueueButton: {
    backgroundColor: '#07624C',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  printQueueButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  // Filter Chips
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },

  chipText: {
    fontSize: 12,
    color: '#1A1A1A',
  },

  chipRemove: {
    padding: 4,
  },

  chipsSection: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
});

export default StockBarcode;
