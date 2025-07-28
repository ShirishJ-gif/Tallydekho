import React, {useState} from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import {getStatusStyle} from '../../utils/Constants';

const DetailList = ({
  data = [],
  filters = {},
  onItemPress,
  headerTitle = 'Invoices',
  FilterModalComponent,
}) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);

 const filteredData = data.filter(item => {
   // Status filter
   const statusMatch = (() => {
     if (!filters.status || filters.status === 'Any Other') return true;
     return item.status.toLowerCase() === filters.status.toLowerCase(); // ✅ exact match
   })();


   // Amount filter
   const amount = parseInt(item.amount.replace(/[₹,]/g, '')) || 0;
   const amountMatch = (() => {
     if (filters.amount === 'Less than ₹10,000') return amount < 10000;
     if (filters.amount === '₹10,000 - ₹50,000')
       return amount >= 10000 && amount <= 50000;
     if (filters.amount === 'More than ₹50,000') return amount > 50000;
     if (filters.amount === 'More than ₹100,000') return amount > 100000;
     return true;
   })();

   return statusMatch && amountMatch;
 });

 // Sorting
 const sortedPayments = [...filteredData].sort((a, b) => {
   if (selectedFilter === 'Overdue') {
     const priority = {Unpaid: 1, Partial: 2, Paid: 3}; // Make sure statuses match your data
     return (priority[a.status] || 4) - (priority[b.status] || 4);
   }
   return 0;
 });



  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{headerTitle}</Text>
        <TouchableOpacity onPress={() => setFilterModalVisible(true)}>
          <MaterialIcons name="more-horiz" size={24} color="#898E9A" />
        </TouchableOpacity>
      </View>

      {FilterModalComponent && isFilterModalVisible && (
        <FilterModalComponent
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
        scrollEnabled={false}
        removeClippedSubviews={false}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <TouchableOpacity onPress={() => onItemPress(item)}>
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

export default DetailList;
