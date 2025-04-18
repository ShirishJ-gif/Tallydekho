// import React from 'react';
// import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import {useNavigation} from '@react-navigation/native';

// const accounts = [
//   {id: '1', name: 'Account 1', balance: '₹350.00', openingBalance: '₹350.00'},
//   {id: '2', name: 'Account 2', balance: '₹450.50', openingBalance: '₹450.50'},
//   {id: '3', name: 'Account 3', balance: '₹560.75', openingBalance: '₹560.75'},
// ];

// const AccountList = () => {

//   const navigation = useNavigation();

//   const formatBalance = amount => {
//     const [whole, decimal] = amount.split('.');
//     return (
//       <Text style={styles.balanceText}>
//         {whole}
//         <Text style={styles.decimalText}>.{decimal}</Text>
//       </Text>
//     );
//   };

//   const renderItem = ({item}) => (
//     <View style={styles.card}>
//       {/* Circular Icon Container with Greyish Background */}
//       <View style={styles.iconWrapper}>
//         <Icon name="user" size={22} color="#8F939E" />
//       </View>

//       <View style={styles.accountDetails}>
//         <Text style={styles.accountName}>{item.name}</Text>
//         <Text style={styles.openingBalance}>
//           Opening balance:{' '}
//           <Text style={styles.balanceAmount}>{item.openingBalance}</Text>
//         </Text>
//       </View>

//       <Text style={styles.balance}>{formatBalance(item.balance)}</Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.accountBox}>
//         {/* Header with Icon */}
//         <View style={styles.headerContainer}>
//           <Text style={styles.header}>Accounts</Text>
//           <TouchableOpacity>
//             <Icon name="bars" size={20} color="#8F939E" />
//           </TouchableOpacity>
//         </View>

//         {/* FlatList inside the same container */}
//         <FlatList
//           scrollEnabled={false}
//           removeClippedSubviews={false}
//           data={accounts}
//           keyExtractor={item => item.id}
//           renderItem={renderItem}
//           showsVerticalScrollIndicator={false}
//         />
//       </View>
//     </View>
//   );
// };

import React from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const accounts = [
  {id: '1', name: 'Account 1', balance: '₹350.00', openingBalance: '₹350.00'},
  {id: '2', name: 'Account 2', balance: '₹450.50', openingBalance: '₹450.50'},
  {id: '3', name: 'Account 3', balance: '₹560.75', openingBalance: '₹560.75'},
];

const AccountList = () => {
  const navigation = useNavigation(); // Get the navigation prop using useNavigation hook

  const formatBalance = amount => {
    const [whole, decimal] = amount.split('.');
    return (
      <Text style={styles.balanceText}>
        {whole}
        <Text style={styles.decimalText}>.{decimal}</Text>
      </Text>
    );
  };

  const renderItem = ({item}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('accountDetails', {account: item})}>
      {/* Circular Icon Container with Greyish Background */}
      <View style={styles.iconWrapper}>
        <Icon name="user" size={22} color="#8F939E" />
      </View>

      <View style={styles.accountDetails}>
        <Text style={styles.accountName}>{item.name}</Text>
        <Text style={styles.openingBalance}>
          Opening balance:{' '}
          <Text style={styles.balanceAmount}>{item.openingBalance}</Text>
        </Text>
      </View>

      <Text style={styles.balance}>{formatBalance(item.balance)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.accountBox}>
        {/* Header with Icon */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Accounts</Text>
          <TouchableOpacity>
            <Ionicons name="filter" size={20} color="#8F939E" />
          </TouchableOpacity>
        </View>

        {/* FlatList inside the same container */}
        <FlatList
          scrollEnabled={false}
          removeClippedSubviews={false}
          data={accounts}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundColorPrimary,
  },
  accountBox: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    backgroundColor: '#F4F5FA',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  accountDetails: {
    flex: 1,
  },
  accountName: {
    fontSize: 14,
    fontWeight: '500',
  },
  openingBalance: {
    fontSize: 12,
    color: '#6C757D',
  },
  balanceAmount: {
    color: '#16C47F',
    fontWeight: '500',
  },
  balanceText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.primaryTitle,
  },
  decimalText: {
    color: Colors.secondaryText, // Different color for the decimal part
    fontWeight: '500',
  },
  balance: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AccountList;
