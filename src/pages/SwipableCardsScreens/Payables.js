import React, {useState} from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import {
  FilterBar,
  FinancialMetricsSection,
  TransactionList,
} from '../../components/financial';
import {filterDataByStatusAndPeriod} from '../../utils/DateFilterHelper';

const Payables = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('recent');
  const [selectedPeriod, setSelectedPeriod] = useState('Period');
  const [selectedFilter, setSelectedFilter] = useState('Period');

  // Custom payables cards data
  const payablesCards = [
    {
      id: 1,
      title: 'Total Due',
      value: '₹1,25,000',
      icon: 'file-text',
      iconColor: '#3B82F6',
      // screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹1,25,000',
      change: '+18%',
    },
    {
      id: 2,
      title: '1-30d',
      value: '₹45,000',
      icon: 'alert-circle',
      iconColor: '#EF4444',
      // screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹45,000',
      change: '+12%',
    },
    {
      id: 3,
      title: '31-60d',
      value: '₹65,000',
      icon: 'calendar',
      iconColor: '#10B981',
      // screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹65,000',
      change: '+25%',
    },
    {
      id: 4,
      title: '61-90d',
      value: '₹55,000',
      icon: 'clock',
      iconColor: '#F59E0B',
      // screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹55,000',
      change: '-8%',
    },
    {
      id: 5,
      title: '90+d',
      value: '₹1,85,000',
      icon: 'trending-up',
      iconColor: '#8B5CF6',
      // screen: 'CashDetailScreen',
      label: 'Payables',
      amount: '₹1,85,000',
      change: '+28%',
    },
  ];

  // Mock data for recent payables with full date information
  const allRecentPayables = [
    {
      id: 1,
      name: 'Tech Solutions Ltd',
      reference: 'PC-2578',
      date: '8 Jul',
      fullDate: '2024-07-08',
      amount: '₹85,000',
    },
    {
      id: 2,
      name: 'Global Suppliers',
      reference: 'PC-2579',
      date: '10 Jul',
      fullDate: '2024-07-10',
      amount: '₹65,000',
    },
    {
      id: 3,
      name: 'Innovation Corp',
      reference: 'PC-2580',
      date: '12 Jul',
      fullDate: '2024-07-12',
      amount: '₹95,000',
    },
    {
      id: 4,
      name: 'Quality Imports',
      reference: 'PC-2581',
      date: '15 Jul',
      fullDate: '2024-07-15',
      amount: '₹75,000',
    },
    {
      id: 5,
      name: 'Smart Systems',
      reference: 'PC-2582',
      date: '18 Jul',
      fullDate: '2024-07-18',
      amount: '₹55,000',
    },
    {
      id: 6,
      name: 'Elite Trading',
      reference: 'PC-2583',
      date: '20 Jul',
      fullDate: '2024-07-20',
      amount: '₹45,000',
    },
    {
      id: 7,
      name: 'Premium Services',
      reference: 'PC-2584',
      date: '22 Jul',
      fullDate: '2024-07-22',
      amount: '₹35,000',
    },
    {
      id: 8,
      name: 'Advanced Systems',
      reference: 'PC-2585',
      date: '25 Jun',
      fullDate: '2024-06-25',
      amount: '₹28,000',
    },
    {
      id: 9,
      name: 'Digital Solutions',
      reference: 'PC-2586',
      date: '25 Jun',
      fullDate: '2024-06-25',
      amount: '₹32,000',
    },
  ];

  // Filter data based on selected period using the helper function
  console.log('Payables - selectedPeriod:', selectedPeriod);
  console.log('Payables - allRecentPayables:', allRecentPayables);

  const filteredRecentPayables = filterDataByStatusAndPeriod(
    allRecentPayables,
    'All', // selectedStatus - not used in payables
    selectedPeriod,
    'date', // dateField - use 'date' field which is in "10 Jul" format
    'status', // statusField - not used in payables
    false, // useIsPaid = false
  );

  console.log('Payables - filteredRecentPayables:', filteredRecentPayables);

  // Mock data for overdue payables
  const overduePayables = [
    {id: 1, name: 'Tech Solutions Ltd', daysOverdue: '28d', amount: '₹125 K'},
    {id: 2, name: 'Global Suppliers', daysOverdue: '35d', amount: '₹95 K'},
    {id: 3, name: 'Innovation Corp', daysOverdue: '42d', amount: '₹185 K'},
    {id: 4, name: 'Quality Imports', daysOverdue: '31d', amount: '₹75 K'},
    {id: 5, name: 'Smart Systems', daysOverdue: '38d', amount: '₹65 K'},
    {id: 6, name: 'Elite Trading', daysOverdue: '45d', amount: '₹55 K'},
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
          setSelectedPeriod={setSelectedPeriod}
        />
        <FinancialMetricsSection
          cards={payablesCards}
          onCardPress={handleCardPress}
        />
      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={{padding: 12}}>
          <View style={{backgroundColor: '#fff', borderRadius: 10}}>
            <TransactionList
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              recentOutstandings={filteredRecentPayables}
              overdueParties={overduePayables}
              recentTabLabel="Recent Payables"
              overdueTabLabel="Overdue Parties"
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

export default Payables;
