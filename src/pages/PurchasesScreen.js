import React from 'react';
import {View, Text, FlatList, StyleSheet, ScrollView} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import BottomNav from '../components/common/NavBar';
import OverviewCard from '../components/dashboard/OverviewCard';
import RecentPurchases from '../components/purchases/RecentPurchases';
import InvoiceCard from '../components/purchases/PurchasesInvoices';
import {categoryColors} from '../utils/Constants';
import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';

const data = [
  {
    index: '0',
    title: 'Purchases',
    amount: '₹130.00',
    percentage: 30,
    color: '#8BC34A',
    categories: [
      'Raw Materials',
      'Packaging Supplies',
      'Others',
      'Inventory Restocking',
      'Vendor Services',
    ],
    icon: 'shopping-bag',
  },
];

const PurchasesScreen = () => {
  const navigation = useNavigation();
  return (
    <>
      <Header
        title="Purchases"
        leftIcon="chevron-left"
        rightIcon="menu"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView style={styles.container}>
        <View style={{}}>
          <FlatList
            data={data}
            nestedScrollEnabled={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <OverviewCard {...item} categoryColors={categoryColors} />
            )}
            removeClippedSubviews={false}
          />
          <RecentPurchases></RecentPurchases>
          <View style={styles.containernew}>
            {/* Heading with Icon */}
            <View style={styles.headernew}>
              <Text style={styles.headingnew}>Purchases Invoices</Text>
              <Feather name="more-horizontal" size={20} color="gray" />
            </View>

            {/* Invoice Card */}
            <InvoiceCard
              invoiceNumber="001234"
              companyName="Larsen & Victor Company Limited"
              date="24/01/2025"
              amount="5,000"
              isPaid={true}
            />
          </View>
        </View>
      </ScrollView>
      <BottomNav />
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
  card: {
    padding: 16,
    marginVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  containernew: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    shadowColor: '#000',
    marginTop: 10,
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
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  vendor: {
    fontSize: 14,
    color: '#333',
    flex: 1, // Allow proper spacing
    textAlign: 'center',
  },
  date: {
    color: 'gray',
    fontSize: 12,
  },
  status: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  amount: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 5,
    textAlign: 'right',
  },
});

export default PurchasesScreen;
