import React, {useState} from 'react';
import {View, ScrollView, StyleSheet, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import {
  CashVsBankRatio,
  TimeFilters,
  CategoryFilters,
  TransactionList,
  DailyOutflowChart,
} from '../../components/payments-receipts';
import {FilterBar, FinancialMetricsSection} from '../../components/financial';

const Receipts = () => {
  const navigation = useNavigation();
  const [selectedTimeFilter, setSelectedTimeFilter] = useState('7D');
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedFilter, setSelectedFilter] = useState('Period');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Receipts-specific cards data - fixed structure to match SwipeableCards expectations
  const receiptsCards = [
    {
      id: 1,
      title: 'Total Receipts',
      value: '₹2,45,000',
      icon: 'trending-up',
      iconColor: '#10B981',
      change: '+12.5%',
    },
    {
      id: 2,
      title: 'Cash Receipts',
      value: '₹1,25,000',
      icon: 'credit-card',
      iconColor: '#3B82F6',
      change: '+8.3%',
    },
    {
      id: 3,
      title: 'Bank Receipts',
      value: '₹1,20,000',
      icon: 'bank',
      iconColor: '#8B5CF6',
      change: '+15.7%',
    },
    {
      id: 4,
      title: 'Pending',
      value: '₹45,000',
      icon: 'clock',
      iconColor: '#F59E0B',
      change: '-5.2%',
    },
    {
      id: 5,
      title: 'Overdue',
      value: '₹12,000',
      icon: 'alert-circle',
      iconColor: '#EF4444',
      change: '-2.1%',
    },
    {
      id: 6,
      title: 'This Month',
      value: '₹85,000',
      icon: 'calendar',
      iconColor: '#06B6D4',
      change: '+18.9%',
    },
    {
      id: 7,
      title: 'Last Month',
      value: '₹1,60,000',
      icon: 'bar-chart-2',
      iconColor: '#84CC16',
      change: '+6.4%',
    },
  ];

  // Handle card press (non-navigating for receipts)
  const handleCardPress = () => {
    // Do nothing - cards are not clickable in receipts
  };

  // Mock data for recent receipts - fixed structure to match payments-receipts TransactionList expectations
  const recentReceipts = [
    {
      id: 1,
      transactionId: 'RCT-001',
      name: 'ABC Company Ltd',
      date: 'Today',
      amount: '₹25,000',
      method: 'Cash',
      status: 'completed',
    },
    {
      id: 2,
      transactionId: 'RCT-002',
      name: 'XYZ Corporation',
      date: 'Yesterday',
      amount: '₹18,500',
      method: 'Bank',
      status: 'completed',
    },
    {
      id: 3,
      transactionId: 'RCT-003',
      name: 'DEF Industries',
      date: '2 days ago',
      amount: '₹32,000',
      method: 'Cash',
      status: 'completed',
    },
    {
      id: 4,
      transactionId: 'RCT-004',
      name: 'GHI Solutions',
      date: '3 days ago',
      amount: '₹15,750',
      method: 'Bank',
      status: 'completed',
    },
    {
      id: 5,
      transactionId: 'RCT-005',
      name: 'JKL Enterprises',
      date: '4 days ago',
      amount: '₹28,900',
      method: 'Cash',
      status: 'completed',
    },
  ];

  // Daily inflow data for receipts (different from payments)
  const dailyInflowData = [18500, 22400, 18900, 35200, 45600, 28900, 32500];
  const dailyInflowDates = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <>
      <View style={{backgroundColor: '#fff', paddingTop: 16}}>
        <FinancialMetricsSection
          cards={receiptsCards}
          onCardPress={handleCardPress}
        />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={{padding: 12}}>
          {/* Daily Inflow Chart */}
          <DailyOutflowChart
            title="Daily Inflow"
            data={dailyInflowData}
            dates={dailyInflowDates}
            lineColor="#3B82F6"
            pointColor="#3B82F6"
          />

          <View
            style={{
              borderRadius: 20,
              backgroundColor: '#fff',
              overflow: 'hidden',
            }}>
            <CashVsBankRatio
              title="Cash vs Bank ratio"
              cashAmount="₹1,25,000"
              bankAmount="₹2,50,000"
              chartAmount="₹1,25,000"
            />
          </View>

          <View style={styles.recentReceiptSection}>
            <Text style={styles.recentReceiptTitle}>Recent Receipts</Text>
            <TimeFilters
              selectedFilter={selectedTimeFilter}
              setSelectedFilter={setSelectedTimeFilter}
            />
            <CategoryFilters
              selectedFilter={selectedCategoryFilter}
              setSelectedFilter={setSelectedCategoryFilter}
            />
            <TransactionList transactions={recentReceipts} type="receipt" />
          </View>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    marginTop: 10,
  },
  recentReceiptSection: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 20,
    marginTop: 10,
  },
  recentReceiptTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    marginBottom: 12,
  },
});

export default Receipts;
