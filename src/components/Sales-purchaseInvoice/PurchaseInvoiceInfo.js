import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import Colors from '../../utils/Colors';
import AddVendorModal from './VendorModal';
import ToolTip from './ToolTip';
import CustomCalendarnew from '../orders/Calender';
import { peopleList } from '../../utils/Constants';
 
const ledgerOptions = [
  'Purchase - Raw Materials',
  'Purchase - Finished Goods',
  'Expenses',
  'Capital Purchases',
  'Etc',
];
 
 
const PurchaseInvoiceInfo = () => {
  const navigation = useNavigation();
  const [ledger, setLedger] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [ledgerDropdownVisible, setLedgerDropdownVisible] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    order: null,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const filteredPeople = peopleList.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
 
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
 
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.heading}>Invoice Scanning & Upload</Text>
        <View style={{marginLeft: 'auto'}}>
          <CustomSwitch />
        </View>
      </View>
      <View style={{marginBottom: 16}}>
        <ToolTip />
      </View>
 
      <TouchableOpacity
        style={styles.scanButton}
        onPress={() => {
          navigation.navigate('scanner', {
            onScanComplete: (scannedCode) => {
              setScannedBarcode(scannedCode);
              // You can use the scanned barcode here as needed
              // For example, search for a product with this barcode
            },
          });
        }}>
        <Text style={styles.scanText}>Scan Barcode</Text>
        <Icon name="scan-outline" size={20} color="#333" />
      </TouchableOpacity>
 
      {/* Ledger Dropdown */}
      <Text style={styles.label}>Ledger Selection</Text>
      <View style={{marginBottom: 16}}>
        <TouchableOpacity
          onPress={() => setLedgerDropdownVisible(!ledgerDropdownVisible)}
          style={styles.dropdownHeader}>
          <Text>{ledger || 'Select Ledger'}</Text>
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
 
      {/* Invoice Fields */}
      <View style={styles.inputRow}>
        <View style={styles.inputBox}>
          <Text style={styles.label}>Invoice Number</Text>
          <TextInput
            value={invoiceNumber}
            onChangeText={setInvoiceNumber}
            placeholder="e.g. INV-001"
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
 
      {/* Search People */}
      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Vendor Selection</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={{marginRight: 8}}
          />
 
          <TextInput
            value={selectedVendor || searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              setSelectedVendor('');
            }}
            placeholder="Search Vendor"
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
 
        {searchQuery.trim().length > 1 ? (
          filteredPeople.length > 0 ? (
            <TouchableOpacity
              style={styles.resultItem}
              onPress={() => {
                setSelectedVendor(filteredPeople[0]);
                setSearchQuery('');
              }}>
              <Icon
                name="person-outline"
                size={18}
                color="#444"
                style={{marginRight: 8}}
              />
              <Text style={styles.resultText}>{filteredPeople[0]}</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          )
        ) : null}
      </View>
 
      {showCalendar && (
        <CustomCalendarnew
          visible={showCalendar}
          initialDate={dateValues[selectedDateField]}
          onSelectDate={handleDateSelected}
          onClose={() => setShowCalendar(false)}
        />
      )}
 
      <AddVendorModal
        visible={showVendorModal}
        onClose={() => setShowVendorModal(false)}
        placeholderName="Party A"
      />
 
      {/* Reference Number */}
      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Purchase Reference Number</Text>
        <TextInput
          value={referenceNumber}
          onChangeText={setReferenceNumber}
          placeholder="e.g. PRN-001"
          placeholderTextColor={'#8F939E'}
          style={styles.input}
        />
      </View>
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
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8EFF6',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginBottom: 16,
  },
  scanText: {
    marginRight: 8,
    fontWeight: '500',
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
    borderBottomColor: Colors.border,
    borderBottomWidth: 1,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputBox: {
    width: '48%',
  },
  label: {
    marginBottom: 8,
    fontSize: 13,
    color: '#8F939E',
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
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultText: {
    fontSize: 14,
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
  dateText: {
    flex: 1,
    color: '#000',
    marginLeft:8
  },
});
 
export default PurchaseInvoiceInfo;