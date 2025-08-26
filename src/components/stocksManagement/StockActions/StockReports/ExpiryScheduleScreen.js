import React, {useState} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import Header from '../../../common/Header';
import ExpiryScheduleFilterModal from './ExpiryScheduleFilterModal';

const ExpiryScheduleScreen = ({navigation}) => {
  const [selectedDayRange, setSelectedDayRange] = useState('0-30');
  const [warehouses, setWarehouses] = useState([
    'Echo Depot',
    'Sierra Storage',
  ]);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [selectedItemGroup, setSelectedItemGroup] = useState(null);

  const dayRangeFilters = [
    {id: '0-30', label: '0 - 30 Day'},
    {id: '31-60', label: '31 - 60 Day'},
    {id: '60+', label: '>60 Day'},
    {id: 'expired', label: 'Expired'},
  ];

  const expiryData = [
    {
      id: '1',
      warehouse: 'Sierra Storage',
      productName: 'Black JBL',
      productId: 'PRD-1002-ABC',
      batch: 'KL98-A12',
      quantity: '87',
      expiryDate: '11/12/25',
      value: '₹112,800',
      daysLeft: '3 Day',
      isUrgent: true,
    },
    {
      id: '2',
      warehouse: 'Echo Depot',
      productName: 'White JBL',
      productId: 'PRD-1003-DEF',
      batch: 'KL98-A13',
      quantity: '87',
      expiryDate: '11/12/25',
      value: '₹112,800',
      daysLeft: '-',
      isUrgent: false,
    },
    {
      id: '3',
      warehouse: 'Sierra Storage',
      productName: 'Red JBL',
      productId: 'PRD-1004-GHI',
      batch: 'KL98-A14',
      quantity: '87',
      expiryDate: '11/12/25',
      value: '₹112,800',
      daysLeft: '-',
      isUrgent: false,
    },
  ];

  const removeWarehouse = warehouseToRemove => {
    setWarehouses(
      warehouses.filter(warehouse => warehouse !== warehouseToRemove),
    );
  };

  const handleFilterSave = () => {
    // Filter logic can be implemented here
    console.log('Filters applied:', {warehouses, selectedItemGroup});
  };

  const renderWarehouseChips = () => (
    <View style={styles.warehouseSection}>
      <Text style={styles.sectionLabel}>Warehouse Filter</Text>
      <View style={styles.chipContainer}>
        {warehouses.map((warehouse, index) => (
          <View key={index} style={styles.chip}>
            <Feather name="home" size={14} color="#8F939E" />
            <Text style={styles.chipText}>{warehouse}</Text>
            <TouchableOpacity
              style={styles.chipRemove}
              onPress={() => removeWarehouse(warehouse)}>
              <Feather name="x" size={12} color="#8F939E" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );

  const renderDayRangeFilters = () => (
    <View style={styles.dayRangeSection}>
      <View style={styles.filterContainer}>
        {dayRangeFilters.map((filter, index) => (
          <React.Fragment key={filter.id}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedDayRange === filter.id && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedDayRange(filter.id)}>
              <Text
                style={[
                  styles.filterText,
                  selectedDayRange === filter.id && styles.activeFilterText,
                ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
            {index < dayRangeFilters.length - 1 && (
              <View style={styles.verticalSeparator} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );

  const renderExpiryItem = ({item}) => (
    <View style={styles.expiryCard}>
      {/* Storage Tag */}
      <View style={styles.storageTag}>
        <Feather name="home" size={16} color="#8F939E" />
        <Text style={styles.storageText}>{item.warehouse}</Text>
      </View>

      {/* Product Info Section */}
      <View style={styles.productSection}>
        <View style={styles.iconContainer}>
          <Feather name="box" size={20} color="#FFFFFF" />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.productName}</Text>
          <Text style={styles.productId}>{item.productId}</Text>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <View style={styles.leftColumn}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Batch/Lot</Text>
              <Text style={styles.detailValue}>{item.batch}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>QTY</Text>
              <Text style={styles.detailValue}>{item.quantity}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Day Left</Text>
              <Text
                style={[
                  styles.detailValue,
                  item.isUrgent && styles.urgentText,
                ]}>
                {item.daysLeft}
              </Text>
            </View>
          </View>
          <View style={styles.rightColumn}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Expiry Date</Text>
              <Text style={styles.detailValue}>{item.expiryDate}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Value</Text>
              <Text style={styles.detailValue}>{item.value}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <Header
        title="Expiry Schedule"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="filter"
        rightIconType="Ionicons"
        onRightPress={() => setIsFilterModalVisible(true)}
        rightBadge={warehouses.length}
      />

      {/* Filter Sections */}
      {renderWarehouseChips()}
      {renderDayRangeFilters()}

      {/* Expiry Items List */}
      <FlatList
        data={expiryData}
        removeClippedSubviews={false}
        keyExtractor={item => item.id}
        renderItem={renderExpiryItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.listSeparator} />}
      />

      {/* Share Button */}
      <View style={styles.shareButtonContainer}>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareButtonText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <ExpiryScheduleFilterModal
        visible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        warehouses={warehouses}
        onWarehouseChange={setWarehouses}
        selectedItemGroup={selectedItemGroup}
        onItemGroupChange={setSelectedItemGroup}
        onSave={handleFilterSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FA',
  },
  warehouseSection: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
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
  dayRangeSection: {
    paddingHorizontal: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeFilterButton: {
    backgroundColor: '#FFFFFF',
  },
  filterText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
  // verticalSeparator: {
  //   width: 1,
  //   backgroundColor: '#E5E7EB',
  //   height: '100%',
  // },
  // listSeparator: {
  //   height: 10,
  // },
  listContainer: {
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  expiryCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    gap: 8,
    marginTop: 10,
  },
  storageTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  storageText: {
    fontSize: 12,
    color: '#8F939E',
  },
  productSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  productId: {
    fontSize: 12,
    color: '#8F939E',
  },
  detailsSection: {
    width: '100%',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftColumn: {
    flex: 1,
    gap: 8,
    marginRight: 8,
  },
  rightColumn: {
    flex: 1,
    gap: 8,
    marginLeft: 12,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '400',
  },
  detailValue: {
    fontSize: 12,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  urgentText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
  shareButtonContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  shareButton: {
    backgroundColor: '#07624C',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExpiryScheduleScreen;
