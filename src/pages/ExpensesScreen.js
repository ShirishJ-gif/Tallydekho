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
// import ErrorBoundary from '../common/ErrorBoundary';

const ExpensesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const data = route.params?.data ? [route.params.data] : [];
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedStatus, setSelectedStatus] = useState('Status');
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

  // Expenses-specific data for swipable cards
  const expensesCards = [
    {
      id: 'expense-today',
      title: 'Today',
      value: '₹85.000',
      iconColor: '#EF4444',
      change: '+15%',
      changeType: 'negative',
      icon: 'calendar',
    },
    {
      id: 'expense-week',
      title: 'This Week',
      value: '₹245.500',
      iconColor: '#F59E0B',
      change: '+8%',
      changeType: 'negative',
      icon: 'calendar',
    },
    {
      id: 'expense-month',
      title: 'This Month',
      value: '₹892.750',
      iconColor: '#DC2626',
      change: '+12%',
      changeType: 'negative',
      icon: 'calendar',
    },
    {
      id: 'expense-pending',
      title: 'Pending',
      value: '₹45.200',
      iconColor: '#F59E0B',
      change: '+3%',
      changeType: 'negative',
      icon: 'clock',
    },
    {
      id: 'expense-overdue',
      title: 'Overdue',
      value: '₹18.500',
      iconColor: '#EF4444',
      change: '+5%',
      changeType: 'negative',
      icon: 'alert-circle',
    },
    {
      id: 'expense-total',
      title: 'Total',
      value: '₹1,286.950',
      iconColor: '#DC2626',
      change: '+11%',
      changeType: 'negative',
      icon: 'trending-down',
    },
    {
      id: 'expense-average',
      title: 'Average',
      value: '₹95.850',
      iconColor: '#F59E0B',
      change: '+7%',
      changeType: 'negative',
      icon: 'bar-chart-2',
    },
  ];

  // Mock transaction data for recent expenses
  const recentExpenses = [
    {
      id: 1,
      reference: 'INV-30975',
      vendor: 'ABC Traders',
      date: '11/01/25 | 09:00 AM',
      amount: '₹42,500',
      isPaid: true,
    },
    {
      id: 2,
      reference: 'INV-30974',
      vendor: 'PQR Exports',
      date: '11/01/25 | 08:30 AM',
      amount: '₹38,200',
      isPaid: false,
    },
    {
      id: 3,
      reference: 'CN-00712',
      vendor: 'XYZ Retail',
      date: '11/01/25 | 08:00 AM',
      amount: '₹55,800',
      isPaid: true,
    },
    {
      id: 4,
      reference: 'INV-30974',
      vendor: 'PQR Exports',
      date: '11/01/25 | 08:30 AM',
      amount: '₹38,200',
      isPaid: false,
    },
    {
      id: 5,
      reference: 'CN-00712',
      vendor: 'XYZ Retail',
      date: '11/01/25 | 08:00 AM',
      amount: '₹55,800',
      isPaid: true,
    },
  ];

  const topCategories = [
    {
      id: 1,
      category: 'Rent',
      totalAmount: '₹9,00,000.00',
      icon: 'home',
      color: '#3B82F6',
    },
    {
      id: 2,
      category: 'Salaries',
      totalAmount: '₹7,60,000.00',
      icon: 'users',
      color: '#10B981',
    },
    {
      id: 3,
      category: 'Utilities',
      totalAmount: '₹2,45,000.00',
      icon: 'zap',
      color: '#F59E0B',
    },
    {
      id: 4,
      category: 'Salaries',
      totalAmount: '₹7,60,000.00',
      icon: 'users',
      color: '#10B981',
    },
    {
      id: 5,
      category: 'Utilities',
      totalAmount: '₹2,45,000.00',
      icon: 'zap',
      color: '#F59E0B',
    },
  ];

  const handleCardPress = card => {
    // Handle card press if needed
    console.log('Card pressed:', card.title);
  };

  const renderTransactionItem = item => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <View style={styles.vendorIcon}>
           <Feather name="arrow-down-left" size={16} color="#10B981" />
          </View>
          <View style={styles.vendorInfo}>
            <View style={styles.vendorRow}>
              <Text style={styles.vendorName}>{item.vendor}</Text>
              <View style={styles.dotSeparator} />
              <Text style={styles.referenceText}>{item.reference}</Text>
            </View>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.transactionAmount}>{item.amount}</Text>
        </View>
      </View>
    </View>
  );

  const renderCategoryItem = item => (
    <View style={styles.categoryCard}>
      <View style={styles.categoryLeft}>
        <View style={[styles.categoryIcon, {backgroundColor: item.color}]}>
          <Feather name={item.icon} size={20} color="#fff" />
        </View>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryName}>{item.category}</Text>
        </View>
      </View>
      <Text style={styles.categoryAmount}>{item.totalAmount}</Text>
    </View>
  );

  return (
    <ErrorBoundary>
      <Header
        title="Expense"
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
        expensesCards={expensesCards}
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
          recentData={recentExpenses}
          topData={topCategories}
          renderTransactionItem={renderTransactionItem}
          renderTopItem={renderCategoryItem}
          tab1Name="Recent Expenses"
          tab2Name="Top Categories"
          tab2Value="categories"
          onViewAllRecent={() => navigation.navigate('expenseRegister')}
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
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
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
  vendorIcon: {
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
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  vendorName: {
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

  categoryCard: {
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
});

export default ExpensesScreen;
