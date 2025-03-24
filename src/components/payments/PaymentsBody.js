import React, {useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const PaymentBody = () => {
  const [selectedFilter, setSelectedFilter] = useState('7D');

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
      status: 'Paid',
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
      status: 'Paid',
    },
    {
      id: '5',
      title: 'Marketing Expenses',
      date: 'Jan, 20 2025',
      amount: '₹500,000',
      status: 'Partial',
    },
  ];

  const getStatusStyle = status => {
    switch (status) {
      case 'Paid':
        return {
          borderColor: '#16C47F',
          backgroundColor: '#E6FCF3',
          dotColor: '#16C47F',
          textColor: '#00C853',
          dotBorderColor: '#00A661',
        };
      case 'Unpaid':
        return {
          borderColor: '#DA3E29',
          backgroundColor: '#F6E6E4',
          dotColor: '#DA3E29',
          textColor: '#D32F2F',
          dotBorderColor: '#9E0200',
        };
      case 'Partial':
        return {
          borderColor: '#8639EB',
          backgroundColor: '#EDE6F8',
          dotColor: '#9043F5',
          textColor: '#9575CD',
          dotBorderColor: '#5E11C3',
        };
      default:
        return {};
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Scheduled Outgoing Payments</Text>
        <MaterialIcons name="more-horiz" size={24} color="gray" />
      </View>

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

      <FlatList
        data={payments}
        removeClippedSubviews={false}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <View
              style={[
                styles.paymentItem,
                index === payments.length - 1 && {borderBottomWidth: 0}, // Remove border for last item
              ]}>
              <View style={styles.paymentDetails}>
                <View style={styles.row}>
                  <View style={styles.iconContainer}>
                    <FontAwesome name="credit-card" size={20} color="#6F7C97" />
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
                      <Text style={styles.paymentAmount}>{item.amount}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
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
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  paymentItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
  },
  paymentDetails: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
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
    color: '#1F1F1F',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  paymentDate: {
    fontSize: 12,
    color: '#8F939E',
  },
  paymentAmount: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 2,
    color: '#1F1F1F',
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

export default PaymentBody;
