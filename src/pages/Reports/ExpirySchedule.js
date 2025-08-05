// import React, {useState} from 'react';
// import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
// import Colors from '../../utils/Colors';
// import Header from '../../components/common/Header';

// const tabs = ['0 - 30 Day', '31 - 60 Day', '>60 Day'];

// const sampleData = [
//   {
//     id: '1',
//     name: 'Black JBL',
//     code: 'PRD-1002-ABC',
//     batch: 'KL98-A12',
//     expiry: '26/08/25',
//     qty: 87,
//     value: '₹112,800',
//     daysLeft: '3 Day',
//     range: 0,
//   },
//   {
//     id: '2',
//     name: 'Sony Speaker',
//     code: 'PRD-2005-DEF',
//     batch: 'SN77-B22',
//     expiry: '20/08/25',
//     qty: 55,
//     value: '₹89,500',
//     daysLeft: '10 Day',
//     range: 0,
//   },
//   {
//     id: '3',
//     name: 'Boat Bass',
//     code: 'PRD-3007-GHI',
//     batch: 'BT67-ZZ1',
//     expiry: '15/09/25',
//     qty: 120,
//     value: '₹140,200',
//     daysLeft: '45 Day',
//     range: 1,
//   },
//   {
//     id: '4',
//     name: 'Realme Pods',
//     code: 'PRD-4009-JKL',
//     batch: 'RMX1002',
//     expiry: '12/09/25',
//     qty: 98,
//     value: '₹75,600',
//     daysLeft: '40 Day',
//     range: 1,
//   },
//   {
//     id: '5',
//     name: 'Apple AirPods',
//     code: 'PRD-5010-MNO',
//     batch: 'APL88-XP',
//     expiry: '01/12/25',
//     qty: 32,
//     value: '₹290,000',
//     daysLeft: '-',
//     range: 2,
//   },
//   {
//     id: '6',
//     name: 'Samsung Buds',
//     code: 'PRD-6011-QRS',
//     batch: 'SMG77-BZ',
//     expiry: '28/11/25',
//     qty: 75,
//     value: '₹115,750',
//     daysLeft: '-',
//     range: 2,
//   },
// ];

// const ProductExpiryCards = () => {
//   const [selectedTab, setSelectedTab] = useState(null); // null = all

//   const handleTabPress = index => {
//     setSelectedTab(prev => (prev === index ? null : index)); // Toggle
//   };

//   const renderTab = (label, index) => (
//     <TouchableOpacity
//       key={index}
//       style={[styles.tab, selectedTab === index && styles.tabSelected]}
//       onPress={() => handleTabPress(index)}>
//       <Text
//         style={[
//           styles.tabText,
//           selectedTab === index && styles.tabTextSelected,
//         ]}>
//         {label}
//       </Text>
//     </TouchableOpacity>
//   );

//   const renderCard = ({item}) => (
//     <View style={styles.card}>
//       <Text style={styles.title}>{item.name}</Text>
//       <Text style={styles.subTitle}>{item.code}</Text>

//       <Text style={styles.row}>
//         Batch/Lot: <Text style={styles.value}>{item.batch}</Text>
//       </Text>
//       <Text style={styles.row}>
//         Expiry Date: <Text style={styles.value}>{item.expiry}</Text>
//       </Text>
//       <Text style={styles.row}>
//         QTY: <Text style={styles.value}>{item.qty}</Text>
//       </Text>
//       <Text style={styles.row}>
//         Value: <Text style={styles.value}>{item.value}</Text>
//       </Text>
//       <Text style={styles.row}>
//         Day Left:{' '}
//         <Text
//           style={[
//             styles.value,
//             item.daysLeft !== '-' ? styles.redText : styles.grayText,
//           ]}>
//           {item.daysLeft}
//         </Text>
//       </Text>
//     </View>
//   );

//   const filteredData =
//     selectedTab === null
//       ? sampleData
//       : sampleData.filter(item => item.range === selectedTab);

//   return (
//     <>
//       <Header
//         title={'Expiry Schedule'}
//         leftIcon="chevron-left"
//         rightIconType="Ionicons"
//         rightIcon="filter"
//       />
//       <View style={styles.container}>
//         <View style={styles.tabsRow}>
//           {tabs.map((label, index) => renderTab(label, index))}
//         </View>

//         <FlatList
//           data={filteredData}
//           showsVerticalScrollIndicator={false}
//           removeClippedSubviews={false}
//           renderItem={renderCard}
//           keyExtractor={item => item.id}
//           contentContainerStyle={{paddingBottom: 16}}
//         />
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 12,
//     backgroundColor: Colors.backgroundColorPrimary,
//     flex: 1,
//   },
//   tabsRow: {
//     flexDirection: 'row',
//     backgroundColor: '#e5e7eb',
//     borderRadius: 8,
//     overflow: 'hidden',
//     marginBottom: 16,
//   },
//   tab: {
//     flex: 1,
//     paddingVertical: 8,
//     alignItems: 'center',
//   },
//   tabSelected: {
//     backgroundColor: '#ffffff',
//   },
//   tabText: {
//     fontSize: 13,
//     color: '#6b7280',
//   },
//   tabTextSelected: {
//     color: '#111827',
//     fontWeight: '600',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 12,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   subTitle: {
//     color: '#6b7280',
//     fontSize: 12,
//     marginBottom: 8,
//   },
//   row: {
//     fontSize: 13,
//     marginVertical: 2,
//     color: '#374151',
//   },
//   value: {
//     fontWeight: '500',
//   },
//   redText: {
//     color: '#dc2626',
//   },
//   grayText: {
//     color: '#9ca3af',
//   },
// });

// export default ProductExpiryCards;

import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Animated,
  Alert,
} from 'react-native';
import Colors from '../../utils/Colors';
import Header from '../../components/common/Header';
import CustomBottomButton from '../../components/common/BottomButton';

const tabs = [
  {label: '0-30 Days', value: 0, color: '#EF4444', bgColor: '#FEF2F2'},
  {label: '31-60 Days', value: 1, color: '#F59E0B', bgColor: '#FFFBEB'},
  {label: '>60 Days', value: 2, color: '#10B981', bgColor: '#F0FDF4'},
];

const sampleData = [
  {
    id: '1',
    name: 'Black JBL Speaker',
    code: 'PRD-1002-ABC',
    batch: 'KL98-A12',
    expiry: '26/08/25',
    qty: 87,
    value: 112800,
    daysLeft: 3,
    range: 0,
    priority: 'critical',
  },
  {
    id: '2',
    name: 'Sony Wireless Speaker',
    code: 'PRD-2005-DEF',
    batch: 'SN77-B22',
    expiry: '20/08/25',
    qty: 55,
    value: 89500,
    daysLeft: 10,
    range: 0,
    priority: 'high',
  },
  {
    id: '3',
    name: 'Boat Bass Headphones',
    code: 'PRD-3007-GHI',
    batch: 'BT67-ZZ1',
    expiry: '15/09/25',
    qty: 120,
    value: 140200,
    daysLeft: 45,
    range: 1,
    priority: 'medium',
  },
  {
    id: '4',
    name: 'Realme Earbuds Pro',
    code: 'PRD-4009-JKL',
    batch: 'RMX1002',
    expiry: '12/09/25',
    qty: 98,
    value: 75600,
    daysLeft: 40,
    range: 1,
    priority: 'medium',
  },
  {
    id: '5',
    name: 'Apple AirPods Pro',
    code: 'PRD-5010-MNO',
    batch: 'APL88-XP',
    expiry: '01/12/25',
    qty: 32,
    value: 290000,
    daysLeft: 120,
    range: 2,
    priority: 'low',
  },
  {
    id: '6',
    name: 'Samsung Galaxy Buds',
    code: 'PRD-6011-QRS',
    batch: 'SMG77-BZ',
    expiry: '28/11/25',
    qty: 75,
    value: 115750,
    daysLeft: 117,
    range: 2,
    priority: 'low',
  },
];

const ProductExpiryCards = () => {
  const [selectedTab, setSelectedTab] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('daysLeft');


  const handleTabPress = index => {
    setSelectedTab(prev => (prev === index ? null : index));
  };

  const handleNotifyPress = item => {
    Alert.alert(
      'Set Reminder',
      `Set a reminder for ${item.name} expiring in ${item.daysLeft} days?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Set Reminder',
          onPress: () => console.log('Reminder set for', item.name),
        },
      ],
    );
  };

  const filteredAndSortedData = useMemo(() => {
    let filtered = sampleData;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        item =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.batch.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Filter by selected tab
    if (selectedTab !== null) {
      filtered = filtered.filter(item => item.range === selectedTab);
    }

    // Sort data
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'daysLeft':
          return a.daysLeft - b.daysLeft;
        case 'value':
          return b.value - a.value;
        case 'qty':
          return b.qty - a.qty;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [searchQuery, selectedTab, sortBy]);

  const getPriorityColor = priority => {
    switch (priority) {
      case 'critical':
        return '#EF4444';
      case 'high':
        return '#F59E0B';
      case 'medium':
        return '#3B82F6';
      case 'low':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const formatCurrency = value => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const formatDaysLeft = days => {
    if (days <= 0) return 'Expired';
    if (days === 1) return '1 Day';
    return `${days} Days`;
  };

  const renderTab = (tab, index) => (
    <TouchableOpacity
      key={index}
      style={[
        styles.tab,
        selectedTab === index && [
          styles.tabSelected,
          {backgroundColor: tab.bgColor},
        ],
      ]}
      onPress={() => handleTabPress(index)}>
      <Text
        style={[
          styles.tabText,
          selectedTab === index && [styles.tabTextSelected, {color: tab.color}],
        ]}>
        {tab.label}
      </Text>
      <View style={[styles.tabBadge, {backgroundColor: tab.color}]}>
        <Text style={styles.tabBadgeText}>
          {sampleData.filter(item => item.range === index).length}
        </Text>
      </View>
    </TouchableOpacity>
  );

  //   const renderSortButton = (label, value) => (
  //     <TouchableOpacity
  //       style={[styles.sortButton, sortBy === value && styles.sortButtonActive]}
  //       onPress={() => setSortBy(value)}>
  //       <Text
  //         style={[
  //           styles.sortButtonText,
  //           sortBy === value && styles.sortButtonTextActive,
  //         ]}>
  //         {label}
  //       </Text>
  //     </TouchableOpacity>
  //   );

  const renderCard = ({item}) => {
    const priorityColor = getPriorityColor(item.priority);
    const tabColor = tabs[item.range].color;

    return (
      <View style={[styles.card]}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.subTitle}>{item.code}</Text>
          </View>
          <View
            style={[
              styles.priorityBadge,
              {backgroundColor: `${priorityColor}15`},
            ]}>
            <Text style={[styles.priorityText, {color: priorityColor}]}>
              {item.priority.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Batch/Lot</Text>
              <Text style={styles.infoValue}>{item.batch}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Expiry Date</Text>
              <Text style={styles.infoValue}>{item.expiry}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Quantity</Text>
              <Text style={styles.infoValue}>{item.qty} units</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Value</Text>
              <Text style={styles.infoValue}>{formatCurrency(item.value)}</Text>
            </View>
          </View>

          <View style={styles.daysLeftContainer}>
            <View
              style={[
                styles.daysLeftBadge,
                {backgroundColor: `${tabColor}15`},
              ]}>
              <Text style={[styles.daysLeftText, {color: tabColor}]}>
                {formatDaysLeft(item.daysLeft)}
              </Text>
            </View>
            {item.daysLeft <= 30 && (
              <TouchableOpacity
                style={styles.notifyButton}
                onPress={() => handleNotifyPress(item)}>
                <Text style={styles.notifyButtonText}>🔔 Notify</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyTitle}>No products found</Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery
          ? 'Try adjusting your search terms'
          : 'No products match the selected filter'}
      </Text>
    </View>
  );

  return (
    <>
      <Header
        title={'Expiry Schedule'}
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
      />
      <View style={styles.container}>
        {/* Search Bar */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search products, codes, or batches..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9CA3AF"
        />

        {/* Enhanced Tabs */}
        <View style={styles.tabsContainer}>
          <View style={styles.tabsRow}>
            {tabs.map((tab, index) => renderTab(tab, index))}
          </View>
        </View>

        {/* Sort Controls
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          <View style={styles.sortButtons}>
            {renderSortButton('Days Left', 'daysLeft')}
            {renderSortButton('Value', 'value')}
            {renderSortButton('Quantity', 'qty')}
            {renderSortButton('Name', 'name')}
          </View>
        </View> */}

        {/* Results Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryText}>
            {filteredAndSortedData.length} products found
          </Text>
          <Text style={styles.summaryValue}>
            Total Value:{' '}
            {formatCurrency(
              filteredAndSortedData.reduce((sum, item) => sum + item.value, 0),
            )}
          </Text>
        </View>

        {/* Cards List */}
        <FlatList
          data={filteredAndSortedData}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
          renderItem={renderCard}
          keyExtractor={item => item.id}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={styles.listContainer}
        />
      </View>
      <CustomBottomButton buttonText="Share" />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    padding: 12,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabsContainer: {
    marginBottom: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 6,
  },
  tabSelected: {
    backgroundColor: 'white',
  },
  tabText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  tabTextSelected: {
    fontWeight: '600',
  },
  tabBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  sortContainer: {
    marginBottom: 12,
  },
  sortLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sortButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  sortButton: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
//   sortButtonActive: {
//     backgroundColor: '#3B82F6',
//     borderColor: '#3B82F6',
//   },
//   sortButtonText: {
//     fontSize: 12,
//     color: '#6B7280',
//     fontWeight: '500',
//   },
//   sortButtonTextActive: {
//     color: 'white',
//   },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  summaryText: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 10,
    marginTop:8
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  subTitle: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '500',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  cardBody: {
    gap: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoItem: {
    flex: 1,
    minWidth: '45%',
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  daysLeftContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  daysLeftBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  daysLeftText: {
    fontSize: 12,
    fontWeight: '600',
  },
  notifyButton: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  notifyButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default ProductExpiryCards;
