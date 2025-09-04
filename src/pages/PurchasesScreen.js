import React, {useState, useCallback, useEffect} from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Header from '../components/common/Header';
import {
  useNavigation,
  useRoute,
  useFocusEffect,
} from '@react-navigation/native';
import Colors from '../utils/Colors';
import Feather from 'react-native-vector-icons/Feather';
import ErrorBoundary from '../components/common/ErrorBoundary';
import TopSection from '../components/dashboard/common/TopSection';
import MainContent from '../components/dashboard/common/MainContent';
import {filterDataByStatusAndPeriod} from '../utils/DateFilterHelper';
// import FinancialMetricsSection from '../components/financial/FinancialMetricsSection';

const PurchasesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const data = route.params?.data ? [route.params.data] : [];
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [activeTab, setActiveTab] = useState('recent');

  // Handle back button press safely
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.navigate('MainTabs', {screen: 'dashboard'});
        }
        return true; // Prevent default behavior
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [navigation]),
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Cleanup any subscriptions or timers here if needed
    };
  }, []);

  // Purchases-specific data for swipable cards
  const purchasesCards = [
    {
      id: 'purchase-today',
      title: 'Today',
      value: '₹92.000',
      iconColor: '#10B981',
      change: '+12%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'purchase-week',
      title: 'This Week',
      value: '₹245.500',
      iconColor: '#3B82F6',
      change: '+8%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'purchase-month',
      title: 'This Month',
      value: '₹892.750',
      iconColor: '#8B5CF6',
      change: '+15%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'purchase-pending',
      title: 'Pending',
      value: '₹45.200',
      iconColor: '#F59E0B',
      change: '-3%',
      changeType: 'negative',
      icon: 'clock',
    },
    {
      id: 'purchase-overdue',
      title: 'Overdue',
      value: '₹18.500',
      iconColor: '#EF4444',
      change: '+5%',
      changeType: 'negative',
      icon: 'alert-circle',
    },
    {
      id: 'purchase-total',
      title: 'Total',
      value: '₹1,201.950',
      iconColor: '#059669',
      change: '+11%',
      changeType: 'positive',
      icon: 'trending-up',
    },
    {
      id: 'purchase-average',
      title: 'Average',
      value: '₹85.850',
      iconColor: '#06B6D4',
      change: '+7%',
      changeType: 'positive',
      icon: 'bar-chart-2',
    },
  ];

  // Mock transaction data with full date information
  const recentPurchases = [
    {
      id: 1,
      status: 'Unpaid',
      reference: 'CN-00712',
      vendor: 'ABC Traders',
      date: '10 Jul',
      fullDate: '10/07/2025', // DD/MM/YYYY format for display
      time: '09:00 AM',
      amount: '₹3,200',
      isPaid: false,
    },
    {
      id: 2,
      status: 'Paid',
      reference: 'INV-30974',
      vendor: 'PQR Exports',
      date: '11 Jul',
      fullDate: '11/07/2025',
      time: '08:30 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 3,
      status: 'Paid',
      reference: 'CN-00712',
      vendor: 'XYZ Retail',
      date: '12 Jul',
      fullDate: '12/07/2025',
      time: '08:00 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 4,
      status: 'Unpaid',
      reference: 'INV-30974',
      vendor: 'PQR Exports',
      date: '13 Jul',
      fullDate: '13/07/2025',
      time: '07:30 PM',
      amount: '₹42,500',
      isPaid: false,
    },
    {
      id: 5,
      status: 'Paid',
      reference: 'CN-00712',
      vendor: 'XYZ Retail',
      date: '14 Jul',
      fullDate: '14/07/2025',
      time: '10:15 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 6,
      status: 'Unpaid',
      reference: 'INV-30975',
      vendor: 'Tech Solutions',
      date: '15 Jul',
      fullDate: '15/07/2025',
      time: '02:45 PM',
      amount: '₹18,750',
      isPaid: false,
    },
    {
      id: 7,
      status: 'Paid',
      reference: 'CN-00713',
      vendor: 'Global Imports',
      date: '16 Jul',
      fullDate: '16/07/2025',
      time: '11:20 AM',
      amount: '₹67,300',
      isPaid: true,
    },
    {
      id: 8,
      status: 'Unpaid',
      reference: 'INV-30976',
      vendor: 'Local Suppliers',
      date: '17 Jul',
      fullDate: '17/07/2025',
      time: '09:15 AM',
      amount: '₹12,800',
      isPaid: false,
    },
    {
      id: 9,
      status: 'Paid',
      reference: 'CN-00714',
      vendor: 'Premium Goods',
      date: '18 Jul',
      fullDate: '18/07/2025',
      time: '03:30 PM',
      amount: '₹89,400',
      isPaid: true,
    },
    {
      id: 10,
      status: 'Unpaid',
      reference: 'INV-30977',
      vendor: 'Quick Delivery',
      date: '19 Jul',
      fullDate: '19/07/2025',
      time: '01:00 PM',
      amount: '₹25,600',
      isPaid: false,
    },
  ];

  const topVendors = [
    {
      id: 1,
      vendor: 'ABC Traders',
      totalAmount: '₹125,000',
      transactionCount: 15,
      color: '#3B82F6',
    },
    {
      id: 2,
      vendor: 'PQR Exports',
      totalAmount: '₹89,500',
      transactionCount: 8,
      color: '#F59E0B',
    },
    {
      id: 3,
      vendor: 'XYZ Retail',
      totalAmount: '₹67,200',
      transactionCount: 12,
      color: '#10B981',
    },
    {
      id: 4,
      vendor: 'PQR Exports',
      totalAmount: '₹89,500',
      transactionCount: 8,
      color: '#F59E0B',
    },
    {
      id: 5,
      vendor: 'XYZ Retail',
      totalAmount: '₹67,200',
      transactionCount: 12,
      color: '#10B981',
    },
  ];

  const handleCardPress = card => {
    // Handle card press if needed
    console.log('Card pressed:', card.title);
  };
  const filteredRecentPurchases = filterDataByStatusAndPeriod(
    recentPurchases,
    selectedStatus,
    selectedPeriod,
    'date',
    'status',
    false,
  );

  const renderTransactionItem = item => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusDot,
              {backgroundColor: item.isPaid ? '#10B981' : '#EF4444'},
            ]}
          />
          <Text
            style={[
              styles.statusText,
              {color: item.isPaid ? '#10B981' : '#EF4444'},
            ]}>
            {item.status}
          </Text>
          <View style={styles.dotSeparator} />
          <Text style={styles.referenceText}>{item.reference}</Text>
        </View>
      </View>

      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <View style={styles.transactionIcon}>
            <Feather name="arrow-down-left" size={16} color="#10B981" />
          </View>
          <View style={styles.vendorInfo}>
            <Text style={styles.vendorName}>{item.vendor}</Text>
            <Text style={styles.transactionDate}>
              {item.fullDate} | {item.time}
            </Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.transactionAmount}>{item.amount}</Text>
        </View>
      </View>
    </View>
  );

  const renderVendorItem = item => (
    <View style={styles.vendorCard}>
      <View style={styles.vendorLeft}>
        <View style={[styles.vendorIcon, {backgroundColor: item.color}]}>
          <Text style={styles.vendorInitial}>{item.vendor.charAt(0)}</Text>
        </View>
        <View style={styles.vendorInfo}>
          <Text style={styles.vendorName}>{item.vendor}</Text>
          <Text style={styles.vendorStats}>
            {item.transactionCount} transactions
          </Text>
        </View>
      </View>
      <Text style={styles.vendorAmount}>{item.totalAmount}</Text>
    </View>
  );

  return (
    <ErrorBoundary>
      <Header
        title="Purchase"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        onLeftPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('MainTabs', {screen: 'dashboard'});
          }
        }}
      />

      {/* Top white section with filters and metrics */}
      <TopSection
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        cards={purchasesCards}
        handleCardPress={handleCardPress}
      />

      {/* Main content section with white background */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <MainContent
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          recentData={filteredRecentPurchases}
          topData={topVendors}
          renderTransactionItem={renderTransactionItem}
          renderTopItem={renderVendorItem}
          tab1Name="Recent Purchases"
          tab2Name="Top Vendors"
          tab2Value="vendors"
          // onViewAllRecent={() => navigation.navigate('dummyscreen')}
          onViewAllRecent={() => navigation.navigate('purchaseRegister')}
          onViewAllTop={() =>
            navigation.navigate('MainTabs', {screen: 'ledger'})
          }
        />
      </ScrollView>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  transactionCard: {
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  referenceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  transactionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0F2F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vendorInfo: {
    flex: 1,
  },
  vendorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  dotSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 8,
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },

  vendorCard: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vendorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  vendorIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vendorInitial: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  vendorStats: {
    fontSize: 12,
    color: '#6B7280',
  },
  vendorAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
});

export default PurchasesScreen;
