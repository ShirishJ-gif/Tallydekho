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
import {useRoute} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../common/Header';
import BottomNav from '../common/NavBar';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const AccountDetailsNew = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const route = useRoute();
  const {account} = route.params; // this is passed from AccountList

  const transactions = [
    {
      id: '1',
      account: 'Account1',
      ref: '#REF-A1-T1',
      date: '01/02/2025',
      debitCredit: '-₹500.00',
      balance: '₹4,500.00',
      description: 'Payment Sent',
      descriptionText:
        'Paid vendor XYZ for software subscription. Debited from account and credited to vendor.',
    },
    {
      id: '2',
      account: 'Account1',
      ref: '#REF-A1-T2',
      date: '03/02/2025',
      debitCredit: '+₹2,000.00',
      balance: '₹6,500.00',
      description: 'Payment Received',
      descriptionText:
        'Received payment from Client ABC for consulting services rendered.',
    },
    {
      id: '3',
      account: 'Account2',
      ref: '#REF-A2-T1',
      date: '05/02/2025',
      debitCredit: '-₹1,200.00',
      balance: '₹3,800.00',
      description: 'Office Supplies',
      descriptionText:
        'Purchased office chairs and desks from OfficeMart. Amount debited.',
    },
    {
      id: '4',
      account: 'Account2',
      ref: '#REF-A2-T2',
      date: '06/02/2025',
      debitCredit: '+₹3,000.00',
      balance: '₹6,800.00',
      description: 'Project Payment',
      descriptionText: 'Received project completion payment from Company DEF.',
    },
    {
      id: '5',
      account: 'Account3',
      ref: '#REF-A3-T1',
      date: '07/02/2025',
      debitCredit: '-₹300.00',
      balance: '₹7,200.00',
      description: 'Utility Bill',
      descriptionText: 'Electricity bill payment for the month of January.',
    },
    {
      id: '6',
      account: 'Account3',
      ref: '#REF-A3-T2',
      date: '08/02/2025',
      debitCredit: '+₹1,000.00',
      balance: '₹8,200.00',
      description: 'Interest Credit',
      descriptionText: 'Monthly interest credited to the account.',
    },
    {
      id: '7',
      account: 'Account1',
      ref: '#REF-A1-T3',
      date: '09/02/2025',
      debitCredit: '-₹250.00',
      balance: '₹6,250.00',
      description: 'Service Charge',
      descriptionText: 'Monthly maintenance service charge debited.',
    },
    {
      id: '8',
      account: 'Account2',
      ref: '#REF-A2-T3',
      date: '10/02/2025',
      debitCredit: '+₹1,500.00',
      balance: '₹8,300.00',
      description: 'Refund Received',
      descriptionText: 'Refund received for returned equipment.',
    },
    {
      id: '9',
      account: 'Account3',
      ref: '#REF-A3-T3',
      date: '11/02/2025',
      debitCredit: '-₹100.00',
      balance: '₹8,100.00',
      description: 'ATM Withdrawal',
      descriptionText: 'Cash withdrawn from ATM.',
    },
    {
      id: '10',
      account: 'Account1',
      ref: '#REF-A1-T4',
      date: '12/02/2025',
      debitCredit: '+₹3,000.00',
      balance: '₹9,250.00',
      description: 'Bonus Received',
      descriptionText: 'Performance bonus credited to the account.',
    },
  ];

  const filteredTransactions = transactions.filter(
    item =>
      item.account.toLowerCase().replace(/\s/g, '') ===
        account.name.toLowerCase().replace(/\s/g, '') &&
      (item.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.account.toLowerCase().includes(searchQuery.toLowerCase())),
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
    paddingHorizontal: 10,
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
    // color: '#FF0000',
    color: Colors.black,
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

export default AccountDetailsNew;
