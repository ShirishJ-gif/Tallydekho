import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Colors from '../../utils/Colors';
import {SwipeRow} from 'react-native-swipe-list-view';
import {useNavigation} from '@react-navigation/native';
import {Icons} from '../../utils/Icons';
import {makePhoneCall, openWhatsAppChat} from '../Helper/CommunicationUtils';

const data = [
  // Sundry Creditors
  {
    id: '1',
    name: 'Indian Export House',
    type: 'Sundry Creditor',
    amount: '₹ 34,000.00',
    amountType: 'Cr',
    nature: 'Liabilities',
    group: 'Liabilities Group',
    phone: '+91 82338 26566',
  },
  {
    id: '2',
    name: 'Sunrise Traders',
    type: 'Sundry Creditor',
    amount: '₹ 8,200.00',
    amountType: 'Cr',
    nature: 'Liabilities',
    group: 'Liabilities Group',
    phone: '+91 87654 32109',
  },
  {
    id: '3',
    name: 'Metro Electronics',
    type: 'Sundry Creditor',
    amount: '₹ 5,000.00',
    amountType: 'Cr',
    nature: 'Liabilities',
    group: 'Liabilities Group',
    phone: '+91 76543 21098',
  },
  {
    id: '4',
    name: 'Tech Solutions Pvt Ltd',
    type: 'Sundry Creditor',
    amount: '₹ 25,500.00',
    amountType: 'Cr',
    nature: 'Liabilities',
    group: 'Liabilities Group',
    phone: '+91 43210 98765',
  },

  // Sundry Debtors
  {
    id: '5',
    name: 'Global Textiles Ltd.',
    type: 'Sundry Debtor',
    amount: '₹ 12,500.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 98765 12345',
  },
  {
    id: '6',
    name: 'Blue Ocean Imports',
    type: 'Sundry Debtor',
    amount: '₹ 19,000.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 87654 23456',
  },
  {
    id: '7',
    name: 'Green Valley Farms',
    type: 'Sundry Debtor',
    amount: '₹ 22,000.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 76543 34567',
  },
  {
    id: '8',
    name: 'Everest Exports',
    type: 'Sundry Debtor',
    amount: '₹ 00.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 54321 56789',
  },

  // Income Accounts
  {
    id: '9',
    name: 'Sales Revenue',
    type: 'Income Account',
    amount: '₹ 125,000.00',
    amountType: 'Cr',
    nature: 'Income',
    group: 'Income Group',
    phone: '+91 98765 11111',
  },
  {
    id: '10',
    name: 'Service Income',
    type: 'Income Account',
    amount: '₹ 45,500.00',
    amountType: 'Cr',
    nature: 'Income',
    group: 'Income Group',
    phone: '+91 87654 22222',
  },
  {
    id: '11',
    name: 'Interest Income',
    type: 'Income Account',
    amount: '₹ 8,200.00',
    amountType: 'Cr',
    nature: 'Income',
    group: 'Income Group',
    phone: '+91 76543 33333',
  },

  // Expense Accounts
  {
    id: '12',
    name: 'Office Rent',
    type: 'Expense Account',
    amount: '₹ 15,000.00',
    amountType: 'Dr',
    nature: 'Expense',
    group: 'Expense Group',
    phone: '+91 43210 66666',
  },
  {
    id: '13',
    name: 'Electricity Bill',
    type: 'Expense Account',
    amount: '₹ 8,500.00',
    amountType: 'Dr',
    nature: 'Expense',
    group: 'Expense Group',
    phone: '+91 32109 77777',
  },
  {
    id: '14',
    name: 'Travel Expenses',
    type: 'Expense Account',
    amount: '₹ 12,800.00',
    amountType: 'Dr',
    nature: 'Expense',
    group: 'Expense Group',
    phone: '+91 21098 88888',
  },
  {
    id: '15',
    name: 'Marketing Expenses',
    type: 'Expense Account',
    amount: '₹ 25,000.00',
    amountType: 'Dr',
    nature: 'Expense',
    group: 'Expense Group',
    phone: '+91 10987 99999',
  },

  // Additional Assets
  {
    id: '16',
    name: 'Cash in Hand',
    type: 'Asset Account',
    amount: '₹ 50,000.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 98765 12345',
  },
  {
    id: '17',
    name: 'Bank Account',
    type: 'Asset Account',
    amount: '₹ 125,000.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 87654 23456',
  },
  {
    id: '18',
    name: 'Office Equipment',
    type: 'Asset Account',
    amount: '₹ 85,000.00',
    amountType: 'Dr',
    nature: 'Assets',
    group: 'Assets Group',
    phone: '+91 76543 34567',
  },
];

const LedgerBody = ({filterData, filterType}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortType, setSortType] = useState(null); // 'alpha' or 'amount'
  const [openRowKey, setOpenRowKey] = useState(null);
  const rowRefs = useRef({});
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      return () => {
        Object.values(rowRefs.current).forEach(ref => {
          if (ref && typeof ref.closeRow === 'function') ref.closeRow();
        });
        setOpenRowKey(null);
      };
    }, []),
  );

  const handleSortAlpha = () => {
    setSortType(prev => (prev === 'alpha' ? null : 'alpha'));
  };

  const handleSortAmount = () => {
    setSortType(prev => (prev === 'amount' ? null : 'amount'));
  };

  const handleSelectType = type => {
    setSelectedType(prev => (prev === type ? '' : type));
  };

  const renderItem = ({item, index}) => {
    const colors = ['#0EA371', '#007E7D', '#00394F', '#00263D'];
    return (
      <SwipeRow
        rightOpenValue={-110}
        disableRightSwipe
        ref={ref => {
          if (ref) rowRefs.current[item.id] = ref;
        }}
        onRowOpen={() => {
          if (
            openRowKey &&
            openRowKey !== item.id &&
            rowRefs.current[openRowKey]
          ) {
            rowRefs.current[openRowKey].closeRow();
          }
          setOpenRowKey(item.id);
        }}
        onRowClose={() => {
          if (openRowKey === item.id) setOpenRowKey(null);
        }}>
        {/* Hidden row (actions) */}
        <View style={styles.rowBack}>
          <TouchableOpacity
            style={[styles.actionButton, {backgroundColor: '#fff'}]}
            onPress={() => makePhoneCall(item.phone)}>
            <MaterialIcons name="phone" size={22} color="#6F7C97" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, {backgroundColor: '#fff'}]}
            onPress={() => openWhatsAppChat(item.phone)}>
            <FontAwesome name="whatsapp" size={22} color="#25D366" />
          </TouchableOpacity>
        </View>
        {/* Visible row (card) */}
        <TouchableWithoutFeedback
          onPress={() =>
            navigation.navigate('ledgerDetails', {
              name: item.name,
              type: item.type,
              amount: item.amount,
            })
          }>
          <View style={styles.card}>
            <View
              style={[
                styles.iconCircle,
                {backgroundColor: colors[index % colors.length]},
              ]}>
              <FontAwesome name="database" size={18} color="#fff" />
            </View>
            <View style={styles.ledgerInfo}>
              <Text style={styles.ledgerName}>{item.name}</Text>
              <Text style={styles.ledgerType}>{item.type}</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.amount}>{item.amount}</Text>
              {item.amount !== '₹ 00.00' && (
                <Text
                  style={[
                    styles.crdr,
                    item.amountType === 'Cr' ? styles.cr : styles.dr,
                  ]}>
                  {item.amountType === 'Cr' ? ' Cr.' : ' Dr.'}
                </Text>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SwipeRow>
    );
  };

  const filteredData = data.filter(item => {
    // Apply initial filterType (e.g., 'Sundry Debtor') from route
    if (filterType && item.type !== filterType) {
      return false;
    }
    // Apply filter modal filters if available
    if (filterData) {
      // Filter by nature (Assets, Liabilities, Income, Expense)
      if (filterData.nature && item.nature !== filterData.nature) {
        return false;
      }

      // Filter by group
      if (filterData.group && item.group !== filterData.group) {
        return false;
      }

      // Filter by hide zero amounts
      if (filterData.hideZero) {
        const numericAmount = parseFloat(item.amount.replace(/[^\d.]/g, ''));
        if (numericAmount === 0) return false;
      }
    }

    // Filter by selectedType (Credit/Debit) and remove zero-amount entries only if a type is selected
    if (selectedType === 'Credit') {
      const numericAmount = parseFloat(item.amount.replace(/[^\d.]/g, ''));
      if (item.amountType !== 'Cr' || numericAmount === 0) return false;
    } else if (selectedType === 'Debit') {
      const numericAmount = parseFloat(item.amount.replace(/[^\d.]/g, ''));
      if (item.amountType !== 'Dr' || numericAmount === 0) return false;
    }
    // When no type is selected, show all entries (including zero-amount)

    // Filter by search text
    const search = searchText.trim().toLowerCase();
    if (!search) return true;
    return (
      item.name.toLowerCase().includes(search) ||
      item.type.toLowerCase().includes(search)
    );
  });

  let sortedData = [...filteredData];
  if (sortType === 'alpha') {
    sortedData.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === 'amount') {
    sortedData.sort((a, b) => {
      // Remove non-numeric chars for comparison
      const numA = parseFloat(a.amount.replace(/[^\d.]/g, ''));
      const numB = parseFloat(b.amount.replace(/[^\d.]/g, ''));
      return numA - numB;
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={20}
          color="#999"
          style={{marginLeft: 10, marginRight: 6}}
        />
        <TextInput
          placeholder="Search Ledgers"
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            selectedType === 'Credit' && styles.selectedToggle,
          ]}
          onPress={() => handleSelectType('Credit')}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <MaterialIcons
              name="credit-card"
              size={18}
              color={selectedType === 'Credit' ? Colors.primaryText : '#8F939E'}
              style={{marginRight: 5}}
            />
            <Text
              style={[
                styles.toggleText,
                selectedType === 'Credit' && styles.selectedText,
              ]}>
              Credit
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            selectedType === 'Debit' && styles.selectedToggle,
          ]}
          onPress={() => handleSelectType('Debit')}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <MaterialIcons
              name="money"
              size={18}
              color={selectedType === 'Debit' ? Colors.primaryText : '#8F939E'}
              style={{marginRight: 5}}
            />
            <Text
              style={[
                styles.toggleText,
                selectedType === 'Debit' && styles.selectedText,
              ]}>
              Debit
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSortAlpha}
          style={{marginLeft: 'auto', marginRight: 12}}>
          {sortType === 'alpha' ? (
            <Icons.AToZDark width={32} height={32} />
          ) : (
            <Icons.AToZLight width={32} height={32} />
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={handleSortAmount} style={{marginRight: 12}}>
          {sortType === 'amount' ? (
            <Icons.OnetoNineDark width={32} height={32} />
          ) : (
            <Icons.OnetoNineLight width={32} height={32} />
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={sortedData}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={false}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingBottom: 0}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
    backgroundColor: '#F6F8FA',
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 16,
    paddingHorizontal: 0,
    color: '#000',
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    marginRight: 10,
  },
  selectedToggle: {
    backgroundColor: '#fff',
    borderColor: Colors.border,
  },
  toggleText: {
    fontSize: 14,
    color: '#666',
  },
  selectedText: {
    color: 'black',
    fontWeight: '400',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0EA371',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ledgerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  ledgerName: {
    fontSize: 14,
    fontWeight: '600',
  },
  ledgerType: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  amount: {
    fontWeight: '600',
    fontSize: 14,
    color: '#000',
  },
  crdr: {
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 4,
  },
  cr: {
    color: '#0EA371',
  },
  dr: {
    color: '#F47B6E',
  },
  rowBack: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 12,
    paddingRight: 10,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});

export default LedgerBody;
