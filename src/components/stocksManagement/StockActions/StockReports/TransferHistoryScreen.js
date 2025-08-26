import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../../utils/Colors';
import TransferHistoryFilterModal from './TransferHistoryFilterModal';

const TransferHistoryScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});

  // Mock data for transfer history
  const transferHistory = [
    {
      id: 'TX-2456',
      status: 'In Transit',
      statusColor: '#16C47F',
      date: '08 July',
      origin: 'Jaipur Delhi',
      destination: 'Delhi',
      itemCount: 3,
      items: ['iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Air M2'],
    },
    {
      id: 'TX-2455',
      status: 'Completed',
      statusColor: '#10B981',
      date: '07 July',
      origin: 'Mumbai Central',
      destination: 'Pune',
      itemCount: 5,
      items: [
        'Dell XPS 13',
        'Sony WH-1000XM5',
        'Apple Watch Series 9',
        'iPad Air 5th Gen',
        'AirPods Pro',
      ],
    },
    {
      id: 'TX-2454',
      status: 'Pending',
      statusColor: '#F59E0B',
      date: '06 July',
      origin: 'Bangalore South',
      destination: 'Chennai',
      itemCount: 2,
      items: ['MacBook Pro M3', 'Samsung Galaxy Tab S9'],
    },
    {
      id: 'TX-2453',
      status: 'Completed',
      statusColor: '#10B981',
      date: '05 July',
      origin: 'Hyderabad Central',
      destination: 'Vizag',
      itemCount: 4,
      items: [
        'iPhone 14 Pro',
        'Samsung Galaxy S23',
        'MacBook Air M1',
        'iPad Pro',
      ],
    },
    {
      id: 'TX-2452',
      status: 'In Transit',
      statusColor: '#16C47F',
      date: '04 July',
      origin: 'Kolkata East',
      destination: 'Siliguri',
      itemCount: 6,
      items: [
        'Dell Inspiron',
        'HP Pavilion',
        'Lenovo ThinkPad',
        'ASUS ROG',
        'Acer Swift',
        'MSI Gaming',
      ],
    },
  ];

  const filteredHistory = transferHistory.filter(
    transfer =>
      transfer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transfer.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transfer.destination.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getStatusIcon = status => {
    switch (status) {
      case 'In Transit':
        return 'truck';
      case 'Completed':
        return 'check-circle';
      case 'Pending':
        return 'clock';
      default:
        return 'circle';
    }
  };

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFilterPress = useCallback(() => {
    setShowFilterModal(true);
  }, []);

  const handleApplyFilters = useCallback(filters => {
    setActiveFilters(filters);
    console.log('Applied filters:', filters);
  }, []);

  const handleReset = useCallback(() => {
    setActiveFilters({});
  }, []);

  const getActiveFilterCount = useCallback(() => {
    let count = 0;
    if (activeFilters.status && activeFilters.status !== 'In Transit')
      count += 1;
    if (activeFilters.fromDate && activeFilters.fromDate !== '01/02/2025')
      count += 1;
    if (activeFilters.toDate && activeFilters.toDate !== '01/02/2025')
      count += 1;
    if (activeFilters.sourceWarehouse) count += 1;
    if (activeFilters.destinationWarehouse) count += 1;
    return count;
  }, [activeFilters]);

  const handleTransferPress = useCallback(transfer => {
    // TODO: Navigate to transfer details
    console.log('Transfer pressed:', transfer.id);
  }, []);

  return (
    <>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Feather name="chevron-left" size={24} color="#8F939E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transfer History</Text>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={handleFilterPress}>
            <Feather
              name="menu"
              size={24}
              color={getActiveFilterCount() > 0 ? '#07624C' : '#1A1A1A'}
            />
            {getActiveFilterCount() > 0 && (
              <View style={styles.filterIndicator} />
            )}
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Feather name="search" size={16} color="#8F939E" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#8F939E"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>

          {/* Active Filters Display */}
          {/* {getActiveFilterCount() > 0 && (
            <View style={styles.activeFiltersContainer}>
              <View style={styles.activeFiltersRow}>
                <Text style={styles.activeFiltersText}>
                  {getActiveFilterCount()} filter
                  {getActiveFilterCount() !== 1 ? 's' : ''} active
                </Text>
                <TouchableOpacity
                  onPress={handleReset}
                  style={styles.clearFiltersButton}>
                  <Text style={styles.clearFiltersText}>Clear all</Text>
                </TouchableOpacity>
              </View>
            </View>
          )} */}
        </View>

        {/* Transfer History List */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          overScrollMode="never">
          {filteredHistory.map((transfer, index) => (
            <TouchableOpacity
              key={transfer.id}
              style={styles.transferCard}
              activeOpacity={0.7}
              onPress={() => handleTransferPress(transfer)}>
              {/* Status and Date Row */}
              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusTag,
                    {backgroundColor: transfer.statusColor},
                  ]}>
                  <Feather
                    name={getStatusIcon(transfer.status)}
                    size={12}
                    color="#FFFFFF"
                  />
                  <Text style={styles.statusText}>{transfer.status}</Text>
                </View>
                <View style={styles.dateContainer}>
                  <View style={styles.dateBullet} />
                  <Text style={styles.dateText}>{transfer.date}</Text>
                </View>
              </View>

              {/* Transfer Route, TX ID, and Item Count Row */}
              <View style={styles.routeRow}>
                <View style={styles.routeSection}>
                  <View style={styles.routeIcon}>
                    <Feather name="arrow-left" size={18} color="#8F939E" />
                  </View>
                  <View style={styles.routeAndIdContainer}>
                    <Text style={styles.routeText}>
                      {transfer.origin}{' '}
                      <Text style={{color: '#8F939E'}}>To</Text>{' '}
                      {transfer.destination}
                    </Text>
                    <Text style={styles.transferId}>#{transfer.id}</Text>
                  </View>
                </View>
                <Text style={styles.itemCount}>{transfer.itemCount} Items</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Filter Modal */}
      <TransferHistoryFilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        onApplyFilters={handleApplyFilters}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 20,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  filterButton: {
    padding: 4,
    position: 'relative',
  },
  filterIndicator: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#07624C',
  },
  searchContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  activeFiltersContainer: {
    marginTop: 12,
    paddingHorizontal: 4,
  },
  activeFiltersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activeFiltersText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  clearFiltersButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  clearFiltersText: {
    fontSize: 14,
    color: '#07624C',
    fontWeight: '600',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1A1A1A',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 8,
  },
  transferCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F2F9',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  statusTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8F939E',
  },
  dateText: {
    fontSize: 12,
    color: '#8F939E',
    fontWeight: '500',
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  routeSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
  },
  routeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  routeAndIdContainer: {
    flex: 1,
    gap: 4,
  },
  routeText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  transferId: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  itemCount: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '500',
    textAlign: 'right',
    minWidth: 60,
  },
});

export default TransferHistoryScreen;
