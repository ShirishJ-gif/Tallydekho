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
  Platform,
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

  const periodOptions = ['Today', 'Last 7 Days', 'Last 30 Days', 'This FY'];
  const groupOptions = ['Electronics', 'Audio', 'Accessories', 'Appliances'];
  const statusOptions = ['Available', 'Reserved', 'Damaged', 'In Transit'];

  // Dummy data for products
  const [products] = useState([
    // Audio Products
    {id: 'PRD-1002-ABC', name: 'Black JBL Speaker', quantity: 245},
    {id: 'PRD-1003-DEF', name: 'White JBL Speaker', quantity: 189},
    {id: 'PRD-1004-GHI', name: 'Red JBL Speaker', quantity: 156},
    {id: 'PRD-1005-JKL', name: 'Blue JBL Speaker', quantity: 234},
    {id: 'PRD-1006-MNO', name: 'Green JBL Speaker', quantity: 98},
    {id: 'PRD-1007-PQR', name: 'Yellow JBL Speaker', quantity: 167},
    {id: 'PRD-1008-STU', name: 'Purple JBL Speaker', quantity: 145},
    {id: 'PRD-1009-VWX', name: 'Orange JBL Speaker', quantity: 223},
    {id: 'PRD-1010-YZA', name: 'Sony WH-1000XM4', quantity: 78},
    {id: 'PRD-1011-BCD', name: 'Bose QuietComfort 35', quantity: 92},
    {id: 'PRD-1012-EFG', name: 'Samsung Galaxy Buds Pro', quantity: 156},
    {id: 'PRD-1013-HIJ', name: 'Apple AirPods Pro', quantity: 203},
    {id: 'PRD-1014-KLM', name: 'Beats Studio3 Wireless', quantity: 134},
    {id: 'PRD-1015-NOP', name: 'Jabra Elite 85t', quantity: 87},

    // Electronics
    {id: 'PRD-1016-QRS', name: 'iPhone 14 Pro Max', quantity: 45},
    {id: 'PRD-1017-TUV', name: 'Samsung Galaxy S23 Ultra', quantity: 67},
    {id: 'PRD-1018-WXY', name: 'MacBook Pro M2', quantity: 23},
    {id: 'PRD-1019-ZAB', name: 'Dell XPS 13 Laptop', quantity: 34},
    {id: 'PRD-1020-CDE', name: 'iPad Pro 12.9"', quantity: 56},
    {id: 'PRD-1021-FGH', name: 'Samsung Galaxy Tab S9', quantity: 41},
    {id: 'PRD-1022-IJK', name: 'Apple Watch Series 8', quantity: 89},
    {id: 'PRD-1023-LMN', name: 'Samsung Galaxy Watch 6', quantity: 73},
    {id: 'PRD-1024-OPQ', name: 'Nintendo Switch OLED', quantity: 112},
    {id: 'PRD-1025-RST', name: 'PlayStation 5 Console', quantity: 28},
    {id: 'PRD-1026-UVW', name: 'Xbox Series X Console', quantity: 31},

    // Computer Accessories
    {id: 'PRD-1027-XYZ', name: 'Logitech MX Master 3 Mouse', quantity: 156},
    {id: 'PRD-1028-ABC', name: 'Apple Magic Keyboard', quantity: 89},
    {id: 'PRD-1029-DEF', name: 'Corsair K100 RGB Keyboard', quantity: 67},
    {id: 'PRD-1030-GHI', name: 'BenQ PD2700U Monitor', quantity: 34},
    {id: 'PRD-1031-JKL', name: 'LG 27UK850-W Monitor', quantity: 42},
    {id: 'PRD-1032-MNO', name: 'Samsung Odyssey G9 Monitor', quantity: 18},
    {id: 'PRD-1033-PQR', name: 'WD My Passport 2TB SSD', quantity: 234},
    {id: 'PRD-1034-STU', name: 'SanDisk Extreme Pro 1TB', quantity: 189},
    {id: 'PRD-1035-VWX', name: 'Seagate Expansion 4TB HDD', quantity: 76},

    // Smart Home
    {id: 'PRD-1036-YZA', name: 'Amazon Echo Dot 4th Gen', quantity: 298},
    {id: 'PRD-1037-BCD', name: 'Google Nest Mini', quantity: 245},
    {id: 'PRD-1038-EFG', name: 'Apple HomePod Mini', quantity: 167},
    {id: 'PRD-1039-HIJ', name: 'Philips Hue Starter Kit', quantity: 89},
    {id: 'PRD-1040-KLM', name: 'Ring Video Doorbell Pro', quantity: 134},
    {id: 'PRD-1041-NOP', name: 'Nest Learning Thermostat', quantity: 67},
    {id: 'PRD-1042-QRS', name: 'Samsung SmartThings Hub', quantity: 45},
    {id: 'PRD-1043-TUV', name: 'Wyze Cam v3 Security Camera', quantity: 178},
    {id: 'PRD-1044-WXY', name: 'Arlo Pro 4 Security Camera', quantity: 92},

    // Gaming
    {id: 'PRD-1045-ZAB', name: 'Razer DeathAdder V3 Pro', quantity: 123},
    {id: 'PRD-1046-CDE', name: 'SteelSeries Arctis Pro Wireless', quantity: 87},
    {id: 'PRD-1047-FGH', name: 'Logitech G Pro X Superlight', quantity: 156},
    {id: 'PRD-1048-IJK', name: 'Corsair Vengeance RGB Pro RAM', quantity: 234},
    {id: 'PRD-1049-LMN', name: 'NVIDIA RTX 4080 Graphics Card', quantity: 12},
    {id: 'PRD-1050-OPQ', name: 'AMD Ryzen 9 7950X CPU', quantity: 23},
    {
      id: 'PRD-1051-RST',
      name: 'ASUS ROG Strix B650-F Motherboard',
      quantity: 45,
    },
    {id: 'PRD-1052-UVW', name: 'Corsair RM850x Power Supply', quantity: 67},

    // Mobile Accessories
    {id: 'PRD-1053-XYZ', name: 'Anker PowerCore 20000mAh', quantity: 189},
    {
      id: 'PRD-1054-ABC',
      name: 'Belkin Boost Charge Wireless Pad',
      quantity: 145,
    },
    {id: 'PRD-1055-DEF', name: 'Spigen Tough Armor Case', quantity: 267},
    {id: 'PRD-1056-GHI', name: 'OtterBox Defender Series Case', quantity: 198},
    {id: 'PRD-1057-JKL', name: 'PopSockets PopGrip', quantity: 345},
    {id: 'PRD-1058-MNO', name: 'Moment Tele Lens 58mm', quantity: 78},
    {id: 'PRD-1059-PQR', name: 'DJI OM 5 Gimbal Stabilizer', quantity: 56},
    {id: 'PRD-1060-STU', name: 'GoPro HERO11 Black', quantity: 34},

    // Office & Productivity
    {id: 'PRD-1061-VWX', name: 'Canon PIXMA TS8320 Printer', quantity: 89},
    {id: 'PRD-1062-YZA', name: 'HP LaserJet Pro M404n', quantity: 67},
    {id: 'PRD-1063-BCD', name: 'Brother HL-L2350DW Printer', quantity: 123},
    {id: 'PRD-1064-EFG', name: 'Epson EcoTank ET-4760', quantity: 78},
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

  const renderFilterChips = (filters, filterType, onRemove) =>
    filters.map((filter, index) => (
      <View key={`${filterType}-${index}`} style={styles.chip}>
        <Text style={styles.chipText}>{filter}</Text>
        <TouchableOpacity
          style={styles.chipRemove}
          onPress={() => onRemove(filterType, filter)}>
          <Feather name="x" size={12} color="#1A1A1A" />
        </TouchableOpacity>
      </View>
    ));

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
            <View style={styles.filterButtonWrapper}>
              <FilterButton
                icon="home"
                title="Period"
                onPress={() =>
                  setShowWarehouseDropdown(prev => !prev)
                }
              />
              {showWarehouseDropdown && (
                <View style={styles.dropdownCard}>
                  {periodOptions.map(option => (
                    <TouchableOpacity
                      key={option}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setWarehouseFilter([option]);
                        setShowWarehouseDropdown(false);
                      }}>
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.filterButtonWrapper}>
              <FilterButton
                icon="layers"
                title="Group"
                onPress={() =>
                  setShowGroupDropdown(prev => !prev)
                }
              />
              {showGroupDropdown && (
                <View style={styles.dropdownCard}>
                  {groupOptions.map(option => (
                    <TouchableOpacity
                      key={option}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setGroupFilter([option]);
                        setShowGroupDropdown(false);
                      }}>
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.filterButtonWrapper}>
              <FilterButton
                icon="check-circle"
                title="Status"
                onPress={() =>
                  setShowStatusDropdown(prev => !prev)
                }
              />
              {showStatusDropdown && (
                <View style={styles.dropdownCard}>
                  {statusOptions.map(option => (
                    <TouchableOpacity
                      key={option}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setStatusFilter([option]);
                        setShowStatusDropdown(false);
                      }}>
                      <Text style={styles.dropdownItemText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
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

        <View style={styles.printQueueSection}>
          <TouchableOpacity
            style={styles.printQueueButton}
            onPress={handleAddToPrintQueue}
            activeOpacity={0.8}>
            <Text style={styles.printQueueButtonText}>Add to Print Queue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },

  // Filter Section
  filterSection: {
    marginHorizontal: 8,
    marginTop: 10,
    borderRadius: 12,
    zIndex: 10,
  },

  filterButtons: {
    flexDirection: 'row',
    gap: 12,
  },

  filterButtonWrapper: {
    flex: 1,
    position: 'relative',
    zIndex: 10,
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },

  dropdownCard: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 6,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    zIndex: 30,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  dropdownItemText: {
    fontSize: 14,
    color: '#333',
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
    paddingVertical: Platform.OS === 'ios' ? 14 : 13,
    minHeight: Platform.OS === 'ios' ? 50 : undefined,
    gap: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: Platform.OS === 'ios' ? 16 : 14,
    color: '#111111',
    paddingVertical: Platform.OS === 'ios' ? 4 : 0,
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
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 12,
    marginTop: 8,
  },

  // Print Queue Button
  printQueueButton: {
    backgroundColor: '#07624C',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: Platform.OS === 'ios' ? 10 : 0,
  },

  printQueueButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  // Filter Chips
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
});

export default StockBarcode;
