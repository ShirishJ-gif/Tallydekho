import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import Colors from '../../utils/Colors';
import CustomCalendarnew from '../orders/Calender';
import AddVendorModal from './VendorModal';
import ToolTip from './ToolTip';

const ledgerOptions = [
  'Purchase - Raw Materials',
  'Purchase - Finished Goods',
  'Expenses',
  'Capital Purchases',
  'Etc',
];

const SalesInvoiceInfo = () => {
  const [ledger, setLedger] = useState('');
  const [ledgerDropdownVisible, setLedgerDropdownVisible] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [dateValues, setDateValues] = useState({
    order: null,
  });

  const [peopleList, setPeopleList] = useState([
    'Amit Sharma',
    'Ravi Kumar',
    'Priya Soni',
    'Neha Agarwal',
    'Karan Mehta',
    'Deepak Jain',
    'Riya Singh',
    'Arjun Verma',
    'Swati Joshi',
    'Nikhil Bansal',
    'Deepak Jain',
  ]);

  const [confirmationMessage, setConfirmationMessage] = useState('');

  const [showTooltip, setShowTooltip] = useState(false);

  const todayPlaceholder = new Date().toLocaleDateString();

  const handleDatePress = fieldKey => {
    setSelectedDateField(fieldKey);
    setShowCalendar(true);
  };

  const handleDateSelected = date => {
    setDateValues(prev => ({
      ...prev,
      [selectedDateField]: date,
    }));
    setShowCalendar(false);
  };

  const handleVendorSaveAndUse = name => {
    console.log('New vendor added from modal:', name);
    setPeopleList(prevList =>
      prevList.includes(name) ? prevList : [name, ...prevList],
    );

    setConfirmationMessage(`New vendor "${name}" added`);
    console.log(peopleList);
    setShowVendorModal(false);

    setTimeout(() => setConfirmationMessage(''), 3000);
  };

  const filteredPeople = peopleList.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.row}>
        <Text style={styles.heading}>
          Party Information <Text style={{color: 'red'}}>*</Text>
          <Text style={{color: '#6F7C97', fontSize: 13}}> mandatory</Text>
        </Text>

        <View style={{marginLeft: 'auto'}}>
          <CustomSwitch />
        </View>
      </View>

      <ToolTip />

      {/* Ledger Dropdown */}
      <Text style={styles.label}>Ledger Selection</Text>
      <View style={{marginBottom: 16}}>
        <TouchableOpacity
          onPress={() => setLedgerDropdownVisible(!ledgerDropdownVisible)}
          style={styles.dropdownHeader}>
          <Text>{ledger || 'Purchase'}</Text>
          <Icon name="chevron-down-outline" size={20} />
        </TouchableOpacity>

        {ledgerDropdownVisible && (
          <View style={styles.dropdown}>
            {ledgerOptions.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.dropdownItem}
                onPress={() => {
                  setLedger(item);
                  setLedgerDropdownVisible(false);
                }}>
                <Icon name="document-text-outline" size={18} color="#333" />
                <Text style={{marginLeft: 8}}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Order Number + Order Date */}
      <View style={styles.inputRow}>
        <View style={styles.inputBox}>
          <Text style={styles.label}>Invoice Number</Text>
          <TextInput
            value={invoiceNumber}
            onChangeText={setInvoiceNumber}
            placeholder="INV-001"
            placeholderTextColor={'#8F939E'}
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Invoice Date</Text>
          <TouchableOpacity
            onPress={() => handleDatePress('order')}
            style={styles.dateInputBox}>
            <Icon
              name="calendar-outline"
              size={18}
              color="#6F7C97"
              style={{marginRight: 8}}
            />
            <Text style={styles.dateText}>
              {dateValues.order
                ? dateValues.order.toLocaleDateString()
                : todayPlaceholder}
            </Text>
            <Icon name="chevron-down-outline" size={18} color="#6F7C97" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Customer Selection */}
      {/* {confirmationMessage !== '' && (
        <Text style={styles.confirmationText}>{confirmationMessage}</Text>
      )} */}

      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Customer Selection</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={{marginRight: 8}}
          />

          <TextInput
            value={selectedCustomer || searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              setSelectedCustomer('');
            }}
            placeholder="Search Customer"
            placeholderTextColor="#8F939E"
            style={styles.input1}
          />

          <View
            style={{
              width: 1,
              height: 20,
              backgroundColor: '#ccc',
              marginRight: 8,
            }}
          />
          <TouchableOpacity onPress={() => setShowVendorModal(true)}>
            <Icon
              name="add-outline"
              size={24}
              color="#8F939E"
              style={{marginRight: 8}}
            />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 0 &&
          (filteredPeople.length > 0 ? (
            filteredPeople.slice(0, 3).map((person, index) => (
              <TouchableOpacity
                key={index}
                style={styles.resultItem}
                onPress={() => {
                  setSelectedCustomer(person);
                  setSearchQuery('');
                }}>
                <Icon
                  name="person-outline"
                  size={18}
                  color="#444"
                  style={{marginRight: 8}}
                />
                <Text style={styles.resultText}>{person}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          ))}
      </View>

      {/* Shared Date Picker */}
      {showCalendar && (
        <CustomCalendarnew
          visible={showCalendar}
          initialDate={dateValues[selectedDateField]}
          onSelectDate={handleDateSelected}
          onClose={() => setShowCalendar(false)}
        />
      )}

      {/* Vendor Modal */}
      <AddVendorModal
        visible={showVendorModal}
        onClose={() => setShowVendorModal(false)}
        onSaveAndUse={handleVendorSaveAndUse} // ✅ pass handler
        showShippingAddress={true}
        showfirstButton={false}
        showSecondButton={true}
        headerText="Add New Customer"
        subText="Fill the Form For information"
        vendorNameLabel="Name"
        placeholderName="Party A"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginTop: 2,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
  },
  label: {
    marginBottom: 8,
    fontSize: 13,
    color: '#8F939E',
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdown: {
    marginTop: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    // borderBottomColor: Colors.border,
    // borderBottomWidth: 1,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputBox: {
    width: '49%',
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  input1: {
    flex: 1,
    height: 40,
    color: '#000',
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 6,
    borderRadius: 8,
  },
  resultText: {
    fontSize: 15,
    color: '#333',
  },
  noResult: {
    marginTop: 6,
    fontStyle: 'italic',
    color: '#999',
    paddingLeft: 8,
  },
  dateInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderColor: Colors.border,
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  dateText: {
    flex: 1,
    color: '#000',
  },
  confirmationText: {
    color: '#34C759', // Green success color
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
});

export default SalesInvoiceInfo;
