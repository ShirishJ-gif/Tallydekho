import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import OverviewCard from '../components/dashboard/OverviewCard';
import RecentExpenses from '../components/expenses/RecentExpenses';
import {categoryColors} from '../utils/Constants';
import InvoiceCard from '../components/purchases/PurchasesInvoices';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Header from '../components/common/Header';
import BottomNav from '../components/common/NavBar';

const expenses = [
  {
    id: '1',
    name: 'Shopify',
    amount: '130.00',
    icon: require('../assets/logo.png'), // Replace with actual path
  },
  {
    id: '2',
    name: 'Stripe',
    amount: '70.00',
    icon: require('../assets/logo.png'), // Replace with actual path
  },
  {
    id: '3',
    name: 'Stripe',
    amount: '100.00',
    icon: require('../assets/logo.png'), // Replace with actual path
  },
];

const data = [
  {
    index: '0',
    title: 'Expenses',
    amount: '₹130.00',
    percentage: 50,
    color: '#FF5733',
    categories: ['Direct', 'Indirect'],
    icon: 'trending-down',
  },
];

const ExpenseScreen = () => {
  const [activeTab, setActiveTab] = useState('Direct');
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Expenses"
        leftIcon="chevron-left"
        rightIcon="menu"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView style={styles.container}>
        <View style={{}}>
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <OverviewCard {...item} categoryColors={categoryColors} />
            )}
            scrollEnabled={false}
            removeClippedSubviews={false}
          />
        </View>
        <RecentExpenses></RecentExpenses>
        {/* Tabs Section */}
        <View style={styles.expenseContainer}>
          <View style={styles.tabsContainer}>
            {['Direct', 'Indirect'].map(tab => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tab, activeTab === tab && styles.activeTab]}>
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTabText,
                  ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Expenses List */}
          <FlatList
            data={expenses}
            scrollEnabled={false}
            keyExtractor={item => item.id}
            removeClippedSubviews={false}
            renderItem={({item}) => (
              <View style={styles.expenseItem}>
                {/* Uncomment when using actual images */}
                <Image source={item.icon} style={styles.icon} />
                <Text style={styles.expenseName}>{item.name}</Text>
                <Text style={styles.expenseAmount}>₹{item.amount}</Text>
              </View>
            )}
          />
        </View>
        <View style={styles.containernew}>
          <View style={styles.headernew}>
            <Text style={styles.headingnew}>Expenses Invoices</Text>
            <Feather name="more-horizontal" size={20} color="gray" />
          </View>

          <InvoiceCard
            invoiceNumber="001234"
            companyName="Larsen & Victor Company Limited"
            date="24/01/2025"
            amount="5,000"
            isPaid={true}
          />
          <InvoiceCard
            invoiceNumber="005679"
            companyName="Larso and Sons Company Limited"
            date="20/10/2025"
            amount="50,000"
            isPaid={true}
          />
        </View>
      </ScrollView>
      <BottomNav></BottomNav>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
  },
  /* Tabs */
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#ECEFF7',
    padding: 5,
    borderRadius: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
  },
  expenseContainer: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  expenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Ensures the amount stays at the end
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
  },
  activeTab: {
    backgroundColor: '#fff',
  },
  tabText: {
    color: '#999',
  },
  activeTabText: {
    fontWeight: 'bold',
    color: '#000',
  },
  icon: {
    width: 30,
    height: 30,
    marginRight: 10,
  },
  expenseName: {
    flex: 1,
    fontWeight: 'bold',
    color: '#8F939E',
  },
  expenseAmount: {
    fontWeight: 'bold',
    textAlign: 'right',
  },
  headernew: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headingnew: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  containernew: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    shadowColor: '#000',
    marginTop: 10,
  },
});

export default ExpenseScreen;
