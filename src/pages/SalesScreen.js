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
import AlertSwipeableCards from '../components/common/AlertSwipeableCards';
import {filterDataByStatusAndPeriod} from '../utils/DateFilterHelper';
// import ErrorBoundary from '../common/ErrorBoundary';

const SalesScreen = () => {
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

  // Sales-specific data for swipable cards
  const salesCards = [
    {
      id: 'sales-today',
      title: 'Today',
      value: '₹125.000',
      iconColor: '#10B981',
      change: '+18%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'sales-week',
      title: 'This Week',
      value: '₹345.500',
      iconColor: '#3B82F6',
      change: '+12%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'sales-month',
      title: 'This Month',
      value: '₹1,192.750',
      iconColor: '#8B5CF6',
      change: '+22%',
      changeType: 'positive',
      icon: 'calendar',
    },
    {
      id: 'sales-pending',
      title: 'Pending',
      value: '₹65.200',
      iconColor: '#F59E0B',
      change: '-2%',
      changeType: 'negative',
      icon: 'clock',
    },
    {
      id: 'sales-overdue',
      title: 'Overdue',
      value: '₹28.500',
      iconColor: '#EF4444',
      change: '+8%',
      changeType: 'negative',
      icon: 'alert-circle',
    },
    {
      id: 'sales-total',
      title: 'Total',
      value: '₹1,756.950',
      iconColor: '#059669',
      change: '+16%',
      changeType: 'positive',
      icon: 'trending-up',
    },
    {
      id: 'sales-average',
      title: 'Average',
      value: '₹125.850',
      iconColor: '#06B6D4',
      change: '+9%',
      changeType: 'positive',
      icon: 'bar-chart-2',
    },
  ];

  // Mock transaction data for recent sales
  const recentSales = [
    {
      id: 1,
      status: 'Paid',
      reference: 'INV-30975',
      customer: 'ABC Traders',
      date: '10 Jul',
      fullDate: '10/07/2025',
      time: '09:00 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 2,
      status: 'Unpaid',
      reference: 'INV-30976',
      customer: 'PQR Exports',
      date: '11 Jul',
      fullDate: '11/07/2025',
      time: '08:30 AM',
      amount: '₹38,200',
      isPaid: false,
    },
    {
      id: 3,
      status: 'Paid',
      reference: 'INV-30977',
      customer: 'XYZ Retail',
      date: '12 Jul',
      fullDate: '12/07/2025',
      time: '08:00 AM',
      amount: '₹55,800',
      isPaid: true,
    },
    {
      id: 4,
      status: 'Paid',
      reference: 'INV-30978',
      customer: 'LMN Industries',
      date: '13 Jul',
      fullDate: '13/07/2025',
      time: '07:30 PM',
      amount: '₹28,900',
      isPaid: true,
    },
    {
      id: 5,
      status: 'Unpaid',
      reference: 'INV-30979',
      customer: 'DEF Corporation',
      date: '14 Jul',
      fullDate: '14/07/2025',
      time: '06:45 PM',
      amount: '₹67,300',
      isPaid: false,
    },
    {
      id: 6,
      status: 'Paid',
      reference: 'INV-30980',
      customer: 'GHI Solutions',
      date: '15 Jul',
      fullDate: '15/07/2025',
      time: '05:15 PM',
      amount: '₹23,400',
      isPaid: true,
    },
    {
      id: 7,
      status: 'Unpaid',
      reference: 'INV-30981',
      customer: 'JKL Enterprises',
      date: '16 Jul',
      fullDate: '16/07/2025',
      time: '04:30 PM',
      amount: '₹34,600',
      isPaid: false,
    },
    {
      id: 8,
      status: 'Paid',
      reference: 'INV-30982',
      customer: 'MNO Trading',
      date: '17 Jul',
      fullDate: '17/07/2025',
      time: '03:45 PM',
      amount: '₹19,800',
      isPaid: true,
    },
    {
      id: 9,
      status: 'Unpaid',
      reference: 'INV-30983',
      customer: 'RST Corporation',
      date: '18 Jul',
      fullDate: '18/07/2025',
      time: '02:20 PM',
      amount: '₹41,200',
      isPaid: false,
    },
    {
      id: 10,
      status: 'Paid',
      reference: 'INV-30984',
      customer: 'UVW Solutions',
      date: '19 Jul',
      fullDate: '19/07/2025',
      time: '01:15 PM',
      amount: '₹52,700',
      isPaid: true,
    },
  ];

  const topParties = [
    {
      id: 1,
      customer: 'ABC Traders',
      totalAmount: '₹1.9M',
      transactionCount: 25,
      initial: 'A',
      color: '#3B82F6',
    },
    {
      id: 2,
      customer: 'PQR Exports',
      totalAmount: '₹1.2M',
      transactionCount: 18,
      initial: 'P',
      color: '#F59E0B',
    },
    {
      id: 3,
      customer: 'Julia Martineze',
      totalAmount: '₹850K',
      transactionCount: 12,
      initial: 'J',
      color: '#3B82F6',
    },
    {
      id: 4,
      customer: 'PQR Exports',
      totalAmount: '₹1.2M',
      transactionCount: 18,
      initial: 'P',
      color: '#F59E0B',
    },
    {
      id: 5,
      customer: 'Julia Martineze',
      totalAmount: '₹850K',
      transactionCount: 12,
      initial: 'J',
      color: '#3B82F6',
    },
  ];

  // Filter recent sales based on selected status and period
  const filteredRecentSales = filterDataByStatusAndPeriod(
    recentSales,
    selectedStatus,
    selectedPeriod,
    'date',
    'status',
    false, // useIsPaid = false for SalesScreen
  );

  const handleCardPress = card => {
    // Handle card press if needed
    console.log('Card pressed:', card.title);
  };

  const renderTransactionItem = item => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <View style={styles.customerIcon}>
            <Feather name="arrow-down-left" size={16} color="#10B981" />
          </View>
          <View style={styles.customerInfo}>
            <View style={styles.customerRow}>
              <Text style={styles.customerName}>{item.customer}</Text>
              <View style={styles.dotSeparator} />
              <Text style={styles.referenceText}>{item.reference}</Text>
            </View>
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

  const renderPartyItem = item => (
    <View style={styles.partyCard}>
      <View style={styles.partyLeft}>
        <View style={[styles.partyIcon, {backgroundColor: item.color}]}>
          <Text style={styles.partyInitial}>{item.initial}</Text>
        </View>
        <View style={styles.partyInfo}>
          <Text style={styles.partyName}>{item.customer}</Text>
        </View>
      </View>
      <Text style={styles.partyAmount}>{item.totalAmount}</Text>
    </View>
  );

  return (
    <>
      <ErrorBoundary>
        <Header
          title="Sales"
          leftIcon="chevron-left"
          rightIconType="Ionicons"
          rightText="E-way Bill"
          rightIcon="filter"
          onLeftPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.navigate('MainTabs', {screen: 'dashboard'});
            }
          }}
          onRightPress={() => navigation.navigate('EWayBill')}
        />

        {/* Top white section with filters and metrics */}
        <TopSection
          selectedPeriod={selectedPeriod}
          setSelectedPeriod={setSelectedPeriod}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          cards={salesCards}
          handleCardPress={handleCardPress}
        />
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Main content section with white background */}
          <MainContent
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            recentData={filteredRecentSales}
            topData={topParties}
            renderTransactionItem={renderTransactionItem}
            renderTopItem={renderPartyItem}
            tab1Name="Recent Sales"
            tab2Name="Top Parties"
            tab2Value="parties"
            onViewAllRecent={() => navigation.navigate('salesRegister')}
            onViewAllTop={() =>
              navigation.navigate('MainTabs', {screen: 'ledger'})
            }
          />
          <AlertSwipeableCards
          />
        </ScrollView>
      </ErrorBoundary>
    </>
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
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    marginBottom: 6,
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
  customerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0F2F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  customerInfo: {
    flex: 1,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  dotSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 8,
  },
  referenceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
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
    fontWeight: '600',
    color: '#111827',
  },

  partyCard: {
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  partyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  partyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  partyInitial: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  partyInfo: {
    flex: 1,
  },
  partyName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  partyStats: {
    fontSize: 12,
    color: '#6B7280',
  },
  partyAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
});

export default SalesScreen;
