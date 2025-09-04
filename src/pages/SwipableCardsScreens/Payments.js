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
      title: 'Today',
      value: '₹75,000',
      icon: 'file-text',
      iconColor: '#3B82F6',
      // screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹75,000',
      change: '+12%',
    },
    {
      id: 2,
      title: 'MTD',
      value: '₹25,000',
      icon: 'alert-circle',
      iconColor: '#EF4444',
      // screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹25,000',
      change: '+8%',
    },
    {
      id: 3,
      title: 'YTD',
      value: '₹35,000',
      icon: 'calendar',
      iconColor: '#10B981',
      // screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹35,000',
      change: '+15%',
    },
    {
      id: 4,
      title: 'Cash',
      value: '₹45,000',
      icon: 'clock',
      iconColor: '#F59E0B',
      // screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹45,000',
      change: '-5%',
    },
    {
      id: 5,
      title: 'Bank',
      value: '₹95,000',
      icon: 'trending-up',
      iconColor: '#8B5CF6',
      // screen: 'CashDetailScreen',
      label: 'Receivables',
      amount: '₹95,000',
      change: '+22%',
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
