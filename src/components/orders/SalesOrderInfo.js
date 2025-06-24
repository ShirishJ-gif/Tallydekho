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
import AddVendorModal from '../Sales-purchaseInvoice/VendorModal';
import CustomCalendarnew from './Calender';
import ToolTip from '../Sales-purchaseInvoice/ToolTip';

const ledgerOptions = [
  'Purchase - Raw Materials',
  'Purchase - Finished Goods',
  'Expenses',
  'Capital Purchases',
  'Etc',
];

const peopleList = [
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
];

const SalesOrderInfo = () => {
  const [ledger, setLedger] = useState('');
  const [ledgerDropdownVisible, setLedgerDropdownVisible] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    order: null,
    due: null,
    validity: null,
  });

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
          {/* <Text style={styles.label1}>Regular</Text> */}
        </View>
      </View>
      <ToolTip/>

      {/* Ledger Dropdown */}
      <Text style={styles.label}>Ledger Selection</Text>
      <View style={styles.dropdownContainer}>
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
          <Text style={styles.label}>Order Number</Text>
          <TextInput
            value={invoiceNumber}
            onChangeText={setInvoiceNumber}
            placeholder="#122492429432"
            placeholderTextColor={'#8F939E'}
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Order Date</Text>
          <TouchableOpacity
            onPress={() => handleDatePress('order')}
            style={styles.dateInputBox}>
            <Icon
              name="calendar-outline"
              size={18}
              color="#6F7C97"
              style={styles.dateIcon}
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
      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Customer Selection</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={styles.iconLeft}
          />

          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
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
              style={styles.iconRight}
            />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 1 ? (
          filteredPeople.length > 0 ? (
            <View style={styles.resultItem}>
              <Icon
                name="person-outline"
                size={18}
                color="#444"
                style={{marginRight: 8}}
              />
              <Text style={styles.resultText}>{filteredPeople[0]}</Text>
            </View>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          )
        ) : null}
      </View>

      {/* Due Date + Validity Period */}
      <View style={{marginTop: 10}}>
        <View style={styles.inputRow}>
          <View style={styles.inputBox}>
            <Text style={styles.label}>Due Date</Text>
            <TouchableOpacity
              onPress={() => handleDatePress('due')}
              style={styles.dateInputBox}>
              <Icon
                name="calendar-outline"
                size={18}
                color="#6F7C97"
                style={styles.dateIcon}
              />
              <Text style={styles.dateText}>
                {dateValues.due
                  ? dateValues.due.toLocaleDateString()
                  : todayPlaceholder}
              </Text>
              <Icon name="chevron-down-outline" size={18} color="#6F7C97" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputBox}>
            <Text style={styles.label}>Validity Period</Text>
            <TouchableOpacity
              onPress={() => handleDatePress('validity')}
              style={styles.dateInputBox}>
              <Icon
                name="calendar-outline"
                size={18}
                color="#6F7C97"
                style={styles.dateIcon}
              />
              <Text style={styles.dateText}>
                {dateValues.validity
                  ? dateValues.validity.toLocaleDateString()
                  : todayPlaceholder}
              </Text>
              <Icon name="chevron-down-outline" size={18} color="#6F7C97" />
            </TouchableOpacity>
            <Text style={{fontSize: 12, color: '#6F7C97', marginTop: 4}}>
              Valid for 30 days
            </Text>
          </View>
        </View>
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
        showShippingAddress={true} // or false
        showfirstButton={false}
        showSecondButton={true}
        vendorNameLabel="Name"
        placeholderName="Party A"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginTop: 10,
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
  label1: {
    marginTop: 6,
    fontSize: 13,
    color: '#8F939E',
  },
  dropdownContainer: {
    marginBottom: 16,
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
    width: '48%',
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
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  resultText: {
    fontSize: 15,
    color: '#333',
  },
  noResult: {
    marginTop: 10,
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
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
  dateIcon: {
    marginRight: 8,
  },
  dateText: {
    flex: 1,
    color: '#000',
  },
});

export default SalesOrderInfo;
