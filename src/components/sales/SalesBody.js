import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import InvoiceCard from '../purchases/PurchasesInvoices';
import Colors from '../../utils/Colors';

const SalesBody = () => {
  const [activeTab, setActiveTab] = useState('Top Parties');

  const data3 = [
    {name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
    {name: 'Vendor Payments', date: 'Jan 18, 2025', amount: '₹125,000'},
    {name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
    {name: 'Vendor Payments', date: 'Jan 18, 2025', amount: '₹125,000'},
    {name: 'Marketing Expenses', date: 'Jan 14 , 2025', amount: '₹50.00'},
    {name: 'Marketing Expenses', date: 'Jan 14 , 2025', amount: '₹5000.00'},
  ];

  const data4 = [
    {
      name: 'Marqus Horizon',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
    {
      name: 'Diego Ashley',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
    {
      name: 'Dolores Patrick',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
    {
      name: 'Julia Martinez',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
    {
      name: 'Papito Balareik',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
    {
      name: 'John drew',
      amount: '50.00',
      image: require('../../assets/logo.png'),
    },
  ];
  return (
    <>
      <View style={styles.container}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{activeTab}</Text>
          <Feather name="more-horizontal" size={20} color="#898E9A" />
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {['Top Parties', 'Ledgers'].map(tab => (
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

        {/* Conditional FlatList Rendering */}
        {activeTab === 'Ledgers' ? (
          <FlatList
            data={data3}
            scrollEnabled={false}
            removeClippedSubviews={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <>
                <View style={styles.listItem}>
                  <View style={styles.iconContainer}>
                    <Feather name="file-text" size={20} color="#6F7C97" />
                  </View>
                  <View style={styles.listTextContainer}>
                    <Text style={styles.listTitle}>{item.name}</Text>
                    <Text style={styles.listDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.listAmount}>{item.amount}</Text>
                </View>
                {index !== data3.length - 1 && <View style={styles.divider} />}
              </>
            )}
          />
        ) : (
          <FlatList
            data={data4}
            scrollEnabled={false}
            removeClippedSubviews={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <>
                <View style={styles.listItem}>
                  <Image source={item.image} style={styles.imageStyle} />
                  <View style={styles.listTextContainer}>
                    <Text style={styles.listTitle}>{item.name}</Text>
                  </View>
                  <Text style={styles.listAmount}>{item.amount}</Text>
                </View>
                {index !== data4.length - 1 && <View style={styles.divider} />}
              </>
            )}
          />
        )}
      </View>
      <View style={styles.invoiceContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sales invoice</Text>
          <Feather name="more-horizontal" size={20} color="#555" />
        </View>
        <InvoiceCard
          invoiceNumber="001234"
          companyName="Larsen & Victor Company Limited"
          date="24/01/2025"
          amount="5,000"
          isPaid={true}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundColorPrimary,
    borderRadius: 5,
    padding: 5,
    marginBottom: 10,
  },
  imageStyle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 5,
  },
  activeTab: {
    backgroundColor: Colors.white,
  },
  tabText: {
    fontSize: 12,
    color: '#808080',
    fontWeight: 'bold',
  },
  activeTabText: {
    color: Colors.black,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F4F5FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  listTextContainer: {
    flex: 1,
  },
  listTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F1F1F',
  },
  listDate: {
    fontSize: 12,
    color: '#8F939E',
  },
  listAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F1F1F',
  },
  invoiceContainer: {
    marginTop: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 10,
  },
});

export default SalesBody;
