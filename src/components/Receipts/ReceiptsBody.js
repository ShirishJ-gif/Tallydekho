import React, {useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {getStatusStyle} from '../../utils/Constants';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import PaymentCard from '../payments/PaymentsCard';

const ReceiptBody = () => {
  const [selectedFilter, setSelectedFilter] = useState('7D');
  const navigation = useNavigation();

  const payments = [
    {
      id: '1',
      title: 'Sales Revenue',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Paid',
    },
    {
      id: '2',
      title: 'Vendor Payments',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Pending',
    },
    {
      id: '3',
      title: 'Marketing Expenses',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Unpaid',
    },
    {
      id: '4',
      title: 'Sales Revenue',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Pending',
    },
    {
      id: '5',
      title: 'Marketing Expenses',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Pending',
    },
    {
      id: '6',
      title: 'Vendor Expenses',
      date: 'Jan, 20 2025',
      amount: '₹100,000',
      status: 'Partial',
    },
  ];

  return (
    <>
      <View style={styles.filterContainer}>
        {['7D', '1M', '3M', '6M'].map(filter => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.activeFilter,
            ]}
            onPress={() => setSelectedFilter(filter)}>
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter && styles.activeFilterText,
              ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <PaymentCard label={'Total Receipts'} />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Recent Transactions</Text>
          <MaterialIcons name="more-horiz" size={24} color="#898E9A" />
        </View>

        <FlatList
          data={payments}
          removeClippedSubviews={false}
          keyExtractor={item => item.id}
          renderItem={({item, index}) => {
            const statusStyle = getStatusStyle(item.status);
            return (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('invoice', {status: item.status})
                }>
                <View
                  style={[
                    styles.paymentItem,
                    index === payments.length - 1 && {borderBottomWidth: 0},
                  ]}>
                  <View style={styles.paymentDetails}>
                    <View style={styles.row}>
                      <View style={styles.iconContainer}>
                        <FontAwesome
                          name="credit-card"
                          size={20}
                          color="#6F7C97"
                        />
                      </View>

                      <View style={styles.titleStatusContainer}>
                        <View style={styles.titleRow}>
                          <Text style={styles.paymentTitle}>{item.title}</Text>
                          <View
                            style={[
                              styles.statusBadge,
                              {
                                borderColor: statusStyle.borderColor,
                                backgroundColor: statusStyle.backgroundColor,
                              },
                            ]}>
                            <View
                              style={[
                                styles.statusDot,
                                {
                                  backgroundColor: statusStyle.dotColor,
                                  borderWidth: 1,
                                  borderColor: statusStyle.dotBorderColor,
                                },
                              ]}
                            />
                            <Text
                              style={[
                                styles.statusText,
                                {color: statusStyle.textColor},
                              ]}>
                              {item.status}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.amountRow}>
                          <Text style={styles.paymentDate}>{item.date}</Text>
                          <Text style={styles.paymentAmount}>
                            {item.amount}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: Colors.white,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    backgroundColor: '#ECEFF7',
    borderRadius: 10,
    padding: 5,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeFilter: {
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  paymentItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  paymentDetails: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: '#F7F9FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#E8EFF6',
  },
  titleStatusContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
    color: Colors.primaryText,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  paymentDate: {
    fontSize: 12,
    color: Colors.secondaryText,
  },
  paymentAmount: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 2,
    color: Colors.primaryText,
  },
  statusBadge: {
    marginRight: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ReceiptBody;
