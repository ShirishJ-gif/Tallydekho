import React, {useState, useRef , useCallback} from 'react';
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

const data = [
  {
    id: '1',
    name: 'Indian Export House',
    type: 'Sundry Creditor',
    amount: '₹ 34,000.00',
    amountType: 'Cr',
  },
  {
    id: '2',
    name: 'Global Textiles Ltd.',
    type: 'Sundry Debtor',
    amount: '₹ 12,500.00',
    amountType: 'Dr',
  },
  {
    id: '3',
    name: 'Sunrise Traders',
    type: 'Sundry Creditor',
    amount: '₹ 8,200.00',
    amountType: 'Cr',
  },
  {
    id: '4',
    name: 'Blue Ocean Imports',
    type: 'Sundry Debtor',
    amount: '₹ 19,000.00',
    amountType: 'Dr',
  },
  {
    id: '5',
    name: 'Metro Electronics',
    type: 'Sundry Creditor',
    amount: '₹ 5,000.00',
    amountType: 'Cr',
  },
  {
    id: '6',
    name: 'Green Valley Farms',
    type: 'Sundry Debtor',
    amount: '₹ 22,000.00',
    amountType: 'Dr',
  },
  {
    id: '7',
    name: 'Urban Supplies',
    type: 'Sundry Creditor',
    amount: '₹ 15,700.00',
    amountType: 'Cr',
  },
  {
    id: '8',
    name: 'Prime Distributors',
    type: 'Sundry Debtor',
    amount: '₹ 9,800.00',
    amountType: 'Dr',
  },
  {
    id: '9',
    name: 'Silverline Agencies',
    type: 'Sundry Creditor',
    amount: '₹ 11,300.00',
    amountType: 'Cr',
  },
  {
    id: '10',
    name: 'Everest Exports',
    type: 'Sundry Debtor',
    amount: '₹ 00.00',
    amountType: 'Dr',
  },
];

const LedgerBody = () => {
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
    setSortType('alpha');
  };

  const handleSortAmount = () => {
    setSortType('amount');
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
            style={[styles.actionButton, {backgroundColor: '#fff'}]}>
            <MaterialIcons name="phone" size={22} color="#6F7C97" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, {backgroundColor: '#fff'}]}>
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
      <TextInput
        placeholder="Search Ledgers."
        placeholderTextColor="#999"
        style={styles.searchInput}
        value={searchText}
        onChangeText={setSearchText}
      />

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
          <FontAwesome
            name="sort-alpha-asc"
            size={20}
            color={sortType === 'alpha' ? Colors.primaryText : '#888'}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSortAmount} style={{marginRight: 12}}>
          <FontAwesome
            name="sort-numeric-asc"
            size={20}
            color={sortType === 'amount' ? Colors.primaryText : '#888'}
          />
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
    backgroundColor: '#F2F2F2',
    flex: 1,
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    paddingLeft: 12,
    fontSize: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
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
    padding: 10,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    marginBottom: 12,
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
    fontSize: 16,
    fontWeight: '600',
  },
  ledgerType: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  amount: {
    fontWeight: '600',
    fontSize: 15,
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
