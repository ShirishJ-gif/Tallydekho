// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   FlatList,
//   StyleSheet,
//   SafeAreaView,
//   ScrollView,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Header from '../common/Header';
// import BottomNav from '../common/NavBar';
// import {useNavigation} from '@react-navigation/native';
// import Colors from '../../utils/Colors';

// const AccountDetails = () => {
//   const navigation = useNavigation();
//   const [searchQuery, setSearchQuery] = useState('');
//   // Sample data for the transactions
//   const transactions = [
//     {
//       id: '1',
//       account: 'Account1',
//       ref: '#REF-9X72B8L1',
//       date: '02/02/2025',
//       debitCredit: '-₹1,00.00',
//       balance: '₹2,50.00',
//       description: 'Description',
//       descriptionText:
//         'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
//     },
//     {
//       id: '2',
//       account: 'Account2',
//       ref: '#REF-9X72B5LQ',
//       date: '02/02/2025',
//       debitCredit: '-₹1,00.00',
//       balance: '₹2,50.00',
//       description: 'Description',
//       descriptionText:
//         'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
//     },
//     {
//       id: '3',
//       account: 'Account3',
//       ref: '#REF-9X72B91P',
//       date: '02/02/2025',
//       debitCredit: '-₹1,00.00',
//       balance: '₹2,50.00',
//       description: 'Description',
//       descriptionText:
//         'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
//     },
//   ];

//   const filteredTransactions = transactions.filter(
//     item =>
//       item.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       item.account.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   // Render each transaction item
//   const renderTransaction = ({item}) => (
//     <View style={styles.transactionCard}>
//       <View style={styles.accountRow}>
//         <View style={styles.accountInfo}>
//           <Icon name="account-circle" size={24} color="#4CAF50" />
//           <Text style={styles.accountText}>{item.account}</Text>
//         </View>
//         <Text style={styles.refText}>{item.ref}</Text>
//       </View>
//       <Text style={styles.dateText}>Transactions Date {item.date}</Text>
//       <View style={styles.amountContainer}>
//         <View style={styles.amountRow}>
//           <View style={styles.amountBox}>
//             <Text style={styles.amountLabel}>Debit/Credit amount</Text>
//             <Text style={styles.debitCredit}>{item.debitCredit}</Text>
//           </View>
//           <View style={styles.amountBox}>
//             <Text style={styles.amountLabel}>Running balance</Text>
//             <Text style={styles.balance}>{item.balance}</Text>
//           </View>
//         </View>
//       </View>
//       <View style={styles.description}>
//         <Text style={styles.descriptionText}>{item.description}</Text>
//       </View>
//       <View style={styles.descriptionBox}>
//         <Text style={styles.descriptionText}>{item.descriptionText}</Text>
//       </View>
//     </View>
//   );

//   return (
//     <>
//       <Header
//         title="Ledgers"
//         rightIcon="file"
//         leftIcon="chevron-left"
//         onLeftPress={() => navigation.goBack()}
//       />

//       <ScrollView style={styles.container}>
//         <View style={styles.searchContainer}>
//           <Icon
//             name="search"
//             size={24}
//             color="#8F939E"
//             style={styles.magnifyingIcon}
//           />
//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search for Transactions"
//             placeholderTextColor="#888"
//             value={searchQuery}
//             onChangeText={text => setSearchQuery(text.replace(/\s+$/, ''))}
//           />
//           <Icon
//             name="filter-list"
//             size={24}
//             color="#8F939E"
//             style={styles.filterIcon}
//           />
//         </View>

//         {/* Transaction List */}
//         <FlatList
//           removeClippedSubviews={false}
//           scrollEnabled={false}
//           data={filteredTransactions}
//           renderItem={renderTransaction}
//           keyExtractor={item => item.id}
//           contentContainerStyle={styles.listContent}
//         />
//       </ScrollView>
//       <BottomNav></BottomNav>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.backgroundColorPrimary,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     padding: 8,
//     margin: 14,
//     backgroundColor: Colors.white,
//   },
//   magnifyingIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     height: 40,
//     fontSize: 16,
//     color: Colors.black,
//   },
//   filterIcon: {
//     marginLeft: 10,
//   },
//   listContent: {
//     padding: 16,
//   },
//   transactionCard: {
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 16,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   accountRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   accountInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   accountText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: Colors.primaryTitle,
//     marginLeft: 8,
//   },
//   refText: {
//     fontSize: 14,
//     color: Colors.secondaryText,
//   },
//   dateText: {
//     fontSize: 12,
//     color: Colors.secondaryText,
//     marginBottom: 12,
//     marginLeft: '32',
//   },
//   amountRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   amountContainer: {
//     backgroundColor: Colors.border,
//     flex: 1,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   amountBox: {
//     flex: 1,
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     padding: 10,
//     margin: 6,
//   },
//   amountLabel: {
//     fontSize: 12,
//     color: Colors.secondaryText,
//     marginBottom: 4,
//   },
//   debitCredit: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#FF0000',
//   },
//   balance: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: Colors.black,
//   },
//   description: {
//     marginLeft: 10,
//   },
//   descriptionBox: {
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     marginTop: 5,
//   },
//   descriptionText: {
//     fontSize: 12,
//     color: Colors.secondaryText,
//     lineHeight: 20,
//   },
// });

// export default AccountDetails;

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../common/Header';
import BottomNav from '../common/NavBar';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const AccountDetails = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  // Sample data for the transactions
  const transactions = [
    {
      id: '1',
      account: 'Account1',
      ref: '#REF-9X72B8L1',
      date: '02/02/2025',
      debitCredit: '-₹1,00.00',
      balance: '₹2,50.00',
      description: 'Description',
      descriptionText:
        'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
    },
    {
      id: '2',
      account: 'Account2',
      ref: '#REF-9X72B5LQ',
      date: '02/02/2025',
      debitCredit: '-₹1,00.00',
      balance: '₹2,50.00',
      description: 'Description',
      descriptionText:
        'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
    },
    {
      id: '3',
      account: 'Account3',
      ref: '#REF-9X72B91P',
      date: '02/02/2025',
      debitCredit: '-₹1,00.00',
      balance: '₹2,50.00',
      description: 'Description',
      descriptionText:
        'Recorded payment of invoice #1023 from ABC Supplies for office materials, debited from the cash account and credited to accounts payable.',
    },
  ];

  const filteredTransactions = transactions.filter(
    item =>
      item.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.account.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Render each transaction item
  const renderTransaction = ({item}) => (
    <View style={styles.transactionCard}>
      <View
        style={{flexDirection: 'row', alignItems: 'center', marginBottom: 4}}>
        {/* Circular Icon */}
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 30,
            backgroundColor: '#F4F5FA',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 10,
            borderWidth: 1,
            borderColor: Colors.border,
          }}>
          <Icon name="person" size={24} color="#6F7C97" />
          {/* Optional small phone icon overlapping */}
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: '#E8F9F2',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Icon name="phone" size={10} color="#16C47F" />
          </View>
        </View>

        {/* Text Section */}
        <View style={{flex: 1}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <View style={{marginTop: 10}}>
              <Text style={styles.accountText}>{item.account}</Text>
            </View>
            <View style={{backgroundColor: '#F4F5FA'}}>
              <Text style={styles.refText}>{item.ref}</Text>
            </View>
          </View>
          <Text style={styles.dateText}>Transactions Date {item.date}</Text>
        </View>
      </View>

      {/* Amount Details */}
      <View style={styles.amountContainer}>
        <View style={styles.amountRow}>
          <View style={styles.amountBox}>
            <Text style={styles.amountLabel}>Debit/Credit amount</Text>
            <Text style={styles.debitCredit}>{item.debitCredit}</Text>
          </View>
          <View style={styles.amountBox}>
            <Text style={styles.amountLabel}>Running balance</Text>
            <Text style={styles.balance}>{item.balance}</Text>
          </View>
        </View>
      </View>

      {/* Descriptions */}
      <View style={styles.description}>
        <Text style={styles.descriptionText}>{item.description}</Text>
      </View>
      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionText}>{item.descriptionText}</Text>
      </View>
    </View>
  );

  return (
    <>
      <Header
        title="Ledgers"
        rightIcon="file"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.container}>
        <View style={styles.searchContainer}>
          <Icon
            name="search"
            size={24}
            color="#8F939E"
            style={styles.magnifyingIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for Transactions"
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={text => setSearchQuery(text.replace(/\s+$/, ''))}
          />
          <Icon
            name="filter-list"
            size={24}
            color="#8F939E"
            style={styles.filterIcon}
          />
        </View>

        {/* Transaction List */}
        <FlatList
          removeClippedSubviews={false}
          scrollEnabled={false}
          data={filteredTransactions}
          renderItem={renderTransaction}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      </ScrollView>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 8,
    margin: 10,
    backgroundColor: Colors.white,
  },
  magnifyingIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: Colors.black,
  },
  filterIcon: {
    marginLeft: 10,
  },
  listContent: {
    padding: 10,
  },
  transactionCard: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  accountInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
  },
  refText: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
  dateText: {
    fontSize: 12,
    color: Colors.secondaryText,
    marginBottom: 10,
    marginTop: 10,
    fontWeight: '400',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amountContainer: {
    backgroundColor: Colors.border,
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  amountBox: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 10,
    margin: 6,
  },
  amountLabel: {
    fontSize: 12,
    color: Colors.secondaryText,
    marginBottom: 4,
  },
  debitCredit: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF0000',
  },
  balance: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.black,
  },
  description: {
    marginLeft: 4,
    marginTop: 10,
  },
  descriptionBox: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 5,
  },
  descriptionText: {
    fontSize: 12,
    color: Colors.secondaryText,
    lineHeight: 20,
  },
});

export default AccountDetails;
