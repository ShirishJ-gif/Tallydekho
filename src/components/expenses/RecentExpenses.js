import React from 'react';
import {View, Text, FlatList, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const expenses = [
  // {
  //   id: '1',
  //   invoice: 'INV - #043095',
  //   vendor: 'Vendor A',
  //   date: '11/01/25 | 09:00 AM',
  //   category: 'Utilities',
  //   amount: '₹500,000',
  //   status: 'Unpaid',
  //   statusColor: '#FF5B5B',
  //   categoryColor: '#FF6B6B',
  // },
  // {
  //   id: '2',
  //   invoice: 'INV - #043095',
  //   vendor: 'Vendor A',
  //   date: '11/01/25 | 09:00 AM',
  //   category: 'Rent',
  //   amount: '₹500,000',
  //   status: 'Partial',
  //   statusColor: '#A689FC',
  //   categoryColor: '#A689FC',
  // },
  // {
  //   id: '3',
  //   invoice: 'INV - #043095',
  //   vendor: 'Vendor A',
  //   date: '11/01/25 | 09:00 AM',
  //   category: 'Supplies',
  //   amount: '₹500,000',
  //   status: 'Paid',
  //   statusColor: '#2ECC71',
  //   categoryColor: '#2ECC71',
  // },
  {
    id: '1',
    invoice: 'INV - #043095',
    vendor: 'Vendor A',
    date: '11/01/25 | 09:00 AM',
    category: 'Utilities',
    amount: '₹500,000',
    status: 'Unpaid',
    statusColor: '#DA3E29',
    categoryColor: '#F56359',
    backgroundColor: '#F6E6E4',
    categoryBackgroundColor: '#F8EBEC',
    dotBorderColor: '#9E0200',
    dotBackgroundColor: '#DA3E29',
  },
  {
    id: '2',
    invoice: 'INV - #043095',
    vendor: 'Vendor A',
    date: '11/01/25 | 09:00 AM',
    category: 'Rent',
    amount: '₹500,000',
    status: 'Partial',
    statusColor: '#8639EB',
    categoryColor: '#A757E9',
    backgroundColor: '#EDE6F8',
    categoryBackgroundColor: '#F1EBFB',
    dotBorderColor: '#5E11C3',
    dotBackgroundColor: '#9043F5',
  },
  {
    id: '3',
    invoice: 'INV - #043095',
    vendor: 'Vendor A',
    date: '11/01/25 | 09:00 AM',
    category: 'Supplies',
    amount: '₹500,000',
    status: 'Paid',
    statusColor: '#16C47F',
    categoryColor: '#3FA8D9',
    backgroundColor: '#E6FCF3',
    categoryBackgroundColor: '#E6F2F8',
    dotBorderColor: '#00A661',
    dotBackgroundColor: '#16C47F',
  },
];

const ExpenseItem = ({item}) => (
  <View style={styles.card}>
    {/* Left Icon */}
    <View style={styles.leftIcon}>
      <View style={styles.iconContainer}>
        <Feather name="arrow-up-right" size={24} color={'#F56359'} />
      </View>
    </View>

    {/* Purchase Details */}
    <View style={styles.details}>
      {/* First Row: Invoice + Vendor */}
      <View style={styles.row}>
        <Text style={styles.invoice}>{item.invoice}</Text>
        <Text style={styles.vendor}> {item.vendor}</Text>
      </View>

      {/* Add vertical space */}
      <View style={{height: 6}} />

      {/* Second Row: Date + Category */}
      <View style={styles.row}>
        <Text style={styles.date}>{item.date}</Text>

        {/* Category Container */}
        <View
          style={[
            styles.categoryContainer,
            {backgroundColor: item.categoryBackgroundColor},
          ]}>
          <View
            style={[styles.categoryDot, {backgroundColor: item.categoryColor}]}
          />
          <Text style={[styles.category, {color: item.categoryColor}]}>
            {item.category}
          </Text>
        </View>
      </View>
    </View>

    {/* Status Button & Amount */}
    <View style={styles.amountSection}>
      <View
        style={[
          styles.statusContainer,
          {
            backgroundColor: item.backgroundColor,
            borderColor: item.statusColor,
          },
        ]}>
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: item.dotBackgroundColor,
              borderColor: item.dotBorderColor,
              borderWidth: 1,
            },
          ]}
        />
        <Text style={[styles.statusText, {color: item.statusColor}]}>
          {item.status}
        </Text>
      </View>

      {/* Add vertical space */}
      <View style={{height: 6}} />

      <Text style={styles.amount}>{item.amount}</Text>
    </View>
  </View>
);

const RecentExpenses = () => {
  return (
    <View style={styles.container}>
      {/* Recent Purchases Header (Title + Icon) */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Recent Expenses</Text>
        <Feather
          name="more-horizontal"
          size={24}
          color="grey"
          style={styles.addIcon}
        />
      </View>

      {/* Purchase List */}
      <FlatList
        data={expenses}
        scrollEnabled={false}
        keyExtractor={item => item.id}
        renderItem={({item}) => <ExpenseItem item={item} />}
        removeClippedSubviews={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addIcon: {
    padding: 5,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 8,
  },
  leftIcon: {
    marginRight: 10,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: Colors.backgroundColorPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  details: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  invoice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  vendor: {
    fontSize: 12,
    color: '#777',
  },
  // dateCategoryRow: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  // },
  date: {
    fontSize: 12,
    color: '#888',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 1,
    marginLeft: 6, // Space between date and category
  },
  categoryDot: {
    width: 6,
    height: 14,
    borderRadius: 0,
    marginRight: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  amountSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  amount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#222',
  },
});

export default RecentExpenses;
