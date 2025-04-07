import React, {useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import {getStatusStyle} from '../../utils/Constants';
import {useNavigation} from '@react-navigation/native';
import FilterModalTwo from '../Modal/FilterModalTwo';

const RecievablesBody = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const navigation = useNavigation();
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);

  const payments = [
    {
      id: '1',
      title: 'Sales Revenue',
      date: 'Jan, 20 2025',
      amount: '₹100,000',
      status: 'Paid',
    },
    {
      id: '2',
      title: 'Vendor Payments',
      date: 'Jan, 10 2024',
      amount: '₹200,000',
      status: 'Paid',
    },
    {
      id: '3',
      title: 'Marketing Expenses',
      date: 'Mar, 20 2023',
      amount: '₹300,000',
      status: 'Unpaid',
    },
    {
      id: '4',
      title: 'Sales Revenue',
      date: 'Jan, 01 2020',
      amount: '₹400,000',
      status: 'Paid',
    },
    {
      id: '5',
      title: 'Marketing Expenses',
      date: 'Jan, 20 2023',
      amount: '₹500,000',
      status: 'Partial',
    },
  ];

  const sortedPayments = [...payments].sort((a, b) => {
    if (selectedFilter === 'Overdue') {
      const priority = {Unpaid: 1, Partial: 2, Paid: 3};
      return (priority[a.status] || 4) - (priority[b.status] || 4);
    }
    return 0;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Invoices</Text>
        <TouchableOpacity onPress={() => setFilterModalVisible(true)}>
          <MaterialIcons name="more-horiz" size={24} color="#898E9A" />
        </TouchableOpacity>
      </View>

      {isFilterModalVisible && (
        <FilterModalTwo
          isVisible={isFilterModalVisible}
          setIsVisible={setFilterModalVisible}
          setFilterModalVisible={setFilterModalVisible}
        />
      )}

      <View style={styles.filterContainer}>
        {['All', 'Overdue'].map(filter => (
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
        data={sortedPayments}
        removeClippedSubviews={false}
        scrollEnabled={false}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <TouchableOpacity onPress={() => navigation.navigate('invoice')}>
              <View
                style={[
                  styles.paymentItem,
                  index === sortedPayments.length - 1 && {borderBottomWidth: 0},
                ]}>
                <View style={styles.paymentDetails}>
                  <View style={styles.row}>
                    <View style={styles.iconContainer}>
                      <Feather name="file-text" size={20} color="#6F7C97" />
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
            </TouchableOpacity>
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
    color: '#494D58',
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
  filterText: {
     color: '#888',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#000',
    fontWeight: 'bold',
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
    fontSize: 14,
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
    fontSize: 14,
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

export default RecievablesBody;
