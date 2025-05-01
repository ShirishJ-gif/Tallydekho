import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const CategoryComponent = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showInvoiceDropdown, setShowInvoiceDropdown] = useState(false);
  const [searchInvoice, setSearchInvoice] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState('');
  const [otherText, setOtherText] = useState('');

  const invoices = [
    {id: '1', name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
    {
      id: '2',
      name: 'Vendor Payments',
      date: 'Jan 20, 2025',
      amount: '₹500,000',
    },
    {id: '3', name: 'Sales Revenue', date: 'Jan 20, 2025', amount: '₹500,000'},
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Category</Text>
      <Text style={styles.subheading}>Purpose/Expense Category</Text>

      {/* Purpose/Expense Dropdown */}
      <TouchableOpacity
        style={styles.dropdown}
        activeOpacity={0.7}
        onPress={() => setShowCategoryDropdown(prev => !prev)}>
        <View style={styles.row}>
          <Text
            style={[
              styles.dropdownText,
              !selectedCategory && styles.placeholderText,
            ]}>
            {selectedCategory || 'Purpose/Expense Category'}
          </Text>
          <Icon
            name={showCategoryDropdown ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#8F939E"
          />
        </View>
      </TouchableOpacity>

      {/* Select Invoices (with entire border) */}
      <View style={styles.selectInvoiceBox}>
        <TouchableOpacity
          style={styles.selectInvoiceContainer}
          activeOpacity={0.7}
          onPress={() => setShowInvoiceDropdown(prev => !prev)}>
          <View style={styles.row}>
            <Text style={styles.selectInvoiceText}>
              {selectedInvoice || 'Select Invoices'}
            </Text>

            <Icon
              name={showInvoiceDropdown ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#8F939E"
            />
          </View>
        </TouchableOpacity>

        {showInvoiceDropdown && (
          <View style={styles.invoiceDropdown}>
            {/* Search Input with Search Icon */}
            <View style={styles.searchInputContainer}>
              <Icon
                name="search"
                size={18}
                color="#8F939E"
                style={{marginHorizontal: 8}}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Invoices"
                placeholderTextColor="#8F939E"
                value={searchInvoice}
                onChangeText={setSearchInvoice}
              />
            </View>

            {/* Invoice List */}
            <FlatList
              data={invoices.filter(item =>
                item.name.toLowerCase().includes(searchInvoice.toLowerCase()),
              )}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              removeClippedSubviews={false}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.invoiceItem}
                  onPress={() => {
                    setSelectedInvoice(item.name);
                    setShowInvoiceDropdown(false);
                  }}>
                  <Icon name="file-text" size={20} color="#8F939E" />
                  <View style={styles.invoiceDetails}>
                    <Text style={styles.invoiceName}>{item.name}</Text>
                    <Text style={styles.invoiceDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.invoiceAmount}>{item.amount}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      {/* Other Option */}
      <View style={styles.otherOptionBox}>
        <View style={styles.radioRow}>
          <Text style={styles.otherText}>Other</Text>
        </View>

        {/* Other Input Field */}
        <View style={styles.otherInputContainer}>
          <TextInput
            style={styles.otherInput}
            placeholder="Testing 123"
            placeholderTextColor={'#8F939E'}
            value={otherText}
            onChangeText={text => {
              if (text.length <= 5000) setOtherText(text);
            }}
            multiline
          />
          <Text style={styles.charCounterInside}>
            {`${otherText.length}/5000`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 1,
    color: '#494D58',
  },
  subheading: {
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 8,
    marginTop: 6,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  //   radioRow: {
  //     flexDirection: 'row',
  //     alignItems: 'center',
  //   },
  dropdownText: {
    fontSize: 14,
    color: '#3A3A3A',
  },
  placeholderText: {
    color: '#8F939E',
  },
  selectInvoiceBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 2,
    marginTop: 4,
    overflow: 'hidden',
  },
  selectInvoiceContainer: {
    padding: 12,
  },
  selectInvoiceText: {
    fontSize: 14,
    color: '#8F939E',
    marginLeft: 2,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#F7F9FC',
    paddingHorizontal: 8,
    margin: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#494D58',
    height: 40,
  },
  invoiceDropdown: {
    backgroundColor: '#fff',
  },
  invoiceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  invoiceDetails: {
    flex: 1,
    marginLeft: 12,
  },
  invoiceName: {
    fontSize: 14,
    color: '#494D58',
    marginBottom: 2,
  },
  invoiceDate: {
    fontSize: 12,
    color: '#8F939E',
  },
  invoiceAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#494D58',
  },
  otherOptionBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    marginTop: 8,
  },
  otherText: {
    fontSize: 14,
    color: '#1F1F1F',
    marginLeft: 8,
    padding: 6,
  },
  otherInputContainer: {
    marginTop: 8,
    position: 'relative',
    paddingHorizontal: 6,
    marginBottom: 16,
  },
  otherInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
    color: '#494D58',
    minHeight: 50,
  },
  charCounterInside: {
    position: 'absolute',
    right: 16,
    top: 18,
    fontSize: 12,
    color: '#8F939E',
  },
});

export default CategoryComponent;
