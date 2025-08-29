import React, {useState} from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import {
  FilterBar,
  FinancialMetricsSection,
  TransactionList,
} from '../../components/financial';

const Receivables = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('recent');
  const [selectedPeriod, setSelectedPeriod] = useState('June 25');
  const [selectedFilter, setSelectedFilter] = useState('Period');

  // Custom receivables cards data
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

  // Mock data for recent outstandings
  const recentOutstandings = [
    {
      id: 1,
      name: 'ABC Traders',
      reference: 'RC-1578',
      date: '10 Jul',
      amount: '₹54,000',
    },
    {
      id: 2,
      name: 'XYZ Retail',
      reference: 'RC-1579',
      date: '12 Jul',
      amount: '₹54,000',
    },
    {
      id: 3,
      name: 'ABC Traders',
      reference: 'RC-1580',
      date: '15 Jul',
      amount: '₹54,000',
    },
    {
      id: 4,
      name: 'XYZ Retail',
      reference: 'RC-1581',
      date: '18 Jul',
      amount: '₹54,000',
    },
    {
      id: 5,
      name: 'ABC Traders',
      reference: 'RC-1582',
      date: '20 Jul',
      amount: '₹54,000',
    },
    {
      id: 6,
      name: 'XYZ Retail',
      reference: 'RC-1583',
      date: '22 Jul',
      amount: '₹54,000',
    },
  ];

  // Mock data for overdue parties
  const overdueParties = [
    {id: 1, name: 'ABC Traders', daysOverdue: '35d', amount: '₹375 K'},
    {id: 2, name: 'PQR Exports', daysOverdue: '42d', amount: '₹375 K'},
    {id: 3, name: 'XYZ Warehousing', daysOverdue: '28d', amount: '₹375 K'},
    {id: 4, name: 'LMN Distributors', daysOverdue: '55d', amount: '₹375 K'},
    {id: 5, name: 'RST Logistics', daysOverdue: '38d', amount: '₹375 K'},
    {id: 6, name: 'ABC Traders', daysOverdue: '45d', amount: '₹375 K'},
  ];

  const handleCardPress = card => {
    // Cards are not clickable - no navigation
    // navigation.navigate('CashDetailScreen', {
    //   label: card.title,
    //   amount: card.value,
    //   change: card.change,
    // });
  };

  return (
    <>
      <View style={{backgroundColor: '#fff'}}>
        <FilterBar
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
          selectedPeriod={selectedPeriod}
        />
        <FinancialMetricsSection
          cards={receivablesCards}
          onCardPress={handleCardPress}
        />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={{padding: 12}}>
          <View style={{backgroundColor: '#fff', borderRadius: 10}}>
            <TransactionList
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              recentOutstandings={recentOutstandings}
              overdueParties={overdueParties}
            />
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
  },
});

export default Receivables;
