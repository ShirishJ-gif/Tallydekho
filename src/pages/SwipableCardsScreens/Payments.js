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

const Payments = () => {
  const navigation = useNavigation();
  const [selectedTimeFilter, setSelectedTimeFilter] = useState('7D');
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedFilter, setSelectedFilter] = useState('Period');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Mock data for recent payments
  const receivablesCards = [
    {
      id: 1,
      title: 'Total Due',
      value: '₹75,000',
      icon: 'file-text',
      iconColor: '#3B82F6',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹75,000',
      change: '+12%',
    },
    {
      id: 2,
      title: 'Overdue',
      value: '₹25,000',
      icon: 'alert-circle',
      iconColor: '#EF4444',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹25,000',
      change: '+8%',
    },
    {
      id: 3,
      title: 'This Month',
      value: '₹35,000',
      icon: 'calendar',
      iconColor: '#10B981',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹35,000',
      change: '+15%',
    },
    {
      id: 4,
      title: 'Last Month',
      value: '₹45,000',
      icon: 'clock',
      iconColor: '#F59E0B',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹45,000',
      change: '-5%',
    },
    {
      id: 5,
      title: 'This Quarter',
      value: '₹95,000',
      icon: 'trending-up',
      iconColor: '#8B5CF6',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹95,000',
      change: '+22%',
    },
    {
      id: 6,
      title: 'Last Quarter',
      value: '₹78,000',
      icon: 'bar-chart-2',
      iconColor: '#06B6D4',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹78,000',
      change: '+18%',
    },
    {
      id: 7,
      title: 'This Year',
      value: '₹2,45,000',
      icon: 'target',
      iconColor: '#EC4899',
      screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹2,45,000',
      change: '+32%',
    },
  ];

  const handleCardPress = card => {
    // Cards are not clickable - no navigation
    // navigation.navigate('CashDetailScreen', {
    //   label: card.title,
    //   amount: card.value,
    //   change: card.change,
    // });
  };

  // Mock data for recent payments - fixed structure to match payments-receipts TransactionList expectations
  const recentPayments = [
    {
      id: 1,
      transactionId: 'PMT-3010',
      name: 'AGL Traders',
      date: '10 Jul',
      amount: '₹75,000',
      method: 'Cash',
      status: 'completed',
    },
    {
      id: 2,
      transactionId: 'PMT-3011',
      name: 'Global Suppliers',
      date: '12 Jul',
      amount: '₹65,000',
      method: 'Bank',
      status: 'completed',
    },
    {
      id: 3,
      transactionId: 'PMT-3012',
      name: 'Tech Solutions',
      date: '15 Jul',
      amount: '₹95,000',
      method: 'Cash',
      status: 'completed',
    },
    {
      id: 4,
      transactionId: 'PMT-3013',
      name: 'Quality Imports',
      date: '18 Jul',
      amount: '₹55,000',
      method: 'Bank',
      status: 'completed',
    },
  ];

  return (
    <>
      <View style={{backgroundColor: '#fff', paddingTop: 16}}>
        <FinancialMetricsSection
          cards={receivablesCards}
          onCardPress={handleCardPress}
        />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={{padding: 12}}>
          {/* Daily Outflow Chart */}
          <DailyOutflowChart />

          <View
            style={{
              borderRadius: 20,
              backgroundColor: '#fff',
              overflow: 'hidden',
            }}>
            <CashVsBankRatio
              title="Cash vs Bank ratio"
              cashAmount="₹75,000"
              bankAmount="₹450,000"
              chartAmount="₹75,000"
            />
          </View>

          <View style={styles.recentPaymentSection}>
            <Text style={styles.recentPaymentTitle}>Recent Payment</Text>

            <TimeFilters
              selectedFilter={selectedTimeFilter}
              setSelectedFilter={setSelectedTimeFilter}
            />

            <CategoryFilters
              selectedFilter={selectedCategoryFilter}
              setSelectedFilter={setSelectedCategoryFilter}
            />

            <TransactionList transactions={recentPayments} type="payment" />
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
  recentPaymentSection: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 20,
    marginTop: 10,
  },
  recentPaymentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    marginBottom: 12,
  },
});

export default Payments;
