import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import Colors from '../../utils/Colors';
import Icon from 'react-native-vector-icons/Feather';

const CustomerSelector = ({
  heading = 'Party Information',
  subHeading = 'Customer Name',
  customerList = [],
  entryLabel = 'Type',
  entrySubLabel = 'Optional (default)',
  onCustomerSelect,
  showEntryMode = true,
  showAddNew = true,
  salesLedgerfield = false,
  onAddNewCustomer,
}) => {
  // States for Customer Dropdown
  const [customerDropdownVisible, setCustomerDropdownVisible] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerSearch, setCustomerSearch] = useState('');

  // States for Sales Ledger Dropdown
  const [salesDropdownVisible, setSalesDropdownVisible] = useState(false);
  const [selectedLedger, setSelectedLedger] = useState(null);
  const [ledgerSearch, setLedgerSearch] = useState('');

  const handleCustomerSelect = name => {
    setSelectedCustomer(name);
    setCustomerSearch('');
    setCustomerDropdownVisible(false);
    onCustomerSelect?.(name);
  };

  const handleLedgerSelect = name => {
    setSelectedLedger(name);
    setLedgerSearch('');
    setSalesDropdownVisible(false);
  };

  const filteredCustomers = customerList.filter(c =>
    c.toLowerCase().includes(customerSearch.toLowerCase()),
  );

  const filteredLedgers = customerList.filter(c =>
    c.toLowerCase().includes(ledgerSearch.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{heading}</Text>

      {showEntryMode && (
        <>
          <Text style={styles.subHeading}>Entry Mode</Text>
          <View style={styles.entryRow}>
            <Text style={styles.entryLabel}>{entryLabel}</Text>
            <View style={styles.switchGroup}>
              <Text style={styles.optionalText}>{entrySubLabel}</Text>
              <CustomSwitch />
            </View>
          </View>
        </>
      )}

      {/* Customer Dropdown */}
      <Text style={styles.subHeading}>{subHeading}</Text>
      <View style={styles.addCustomerBox}>
        <View style={styles.customerBoxContent}>
          {selectedCustomer ? (
            <View style={styles.chip}>
              <Text>{selectedCustomer}</Text>
              <TouchableOpacity onPress={() => setSelectedCustomer(null)}>
                <Ionicons name="close" size={14} style={{marginLeft: 4}} />
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={{color: '#666', flex: 1}}>Select Customer</Text>
          )}
          <TouchableOpacity
            onPress={() => setCustomerDropdownVisible(prev => !prev)}>
            <Ionicons
              name={customerDropdownVisible ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={Colors.IconColor}
              style={{marginLeft: 8}}
            />
          </TouchableOpacity>
        </View>
      </View>

      {customerDropdownVisible && (
        <View style={styles.dropdown}>
          <View style={styles.searchBox}>
            <Ionicons
              name="search"
              size={18}
              color="#8F939E"
              style={{marginRight: 6}}
            />
            <TextInput
              placeholder="Search for parties..."
              style={styles.input}
              value={customerSearch}
              onChangeText={setCustomerSearch}
              placeholderTextColor={Colors.secondaryText}
            />
          </View>
          <View style={styles.dropdownListSection}>
            {showAddNew && (
              <TouchableOpacity
                style={styles.addNew}
                onPress={onAddNewCustomer}>
                <Ionicons name="add" size={22} color={Colors.IconColor} />
                <Text style={styles.addNewText}>Add New Customer</Text>
              </TouchableOpacity>
            )}
            <FlatList
              data={filteredCustomers}
              keyExtractor={item => item}
              removeClippedSubviews={false}
              scrollEnabled={false}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.customerItem}
                  onPress={() => handleCustomerSelect(item)}>
                  <Icon name="users" size={20} color="#6F7C97" />
                  <Text style={styles.customerText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      )}

      {/* Sales Ledger Dropdown */}
      {salesLedgerfield && (
        <>
          <Text style={[styles.subHeading, {marginTop: 10}]}>Sales Ledger</Text>
          <View style={styles.addCustomerBox}>
            <View style={styles.customerBoxContent}>
              {selectedLedger ? (
                <View style={styles.chip}>
                  <Text>{selectedLedger}</Text>
                  <TouchableOpacity onPress={() => setSelectedLedger(null)}>
                    <Ionicons name="close" size={14} style={{marginLeft: 4}} />
                  </TouchableOpacity>
                </View>
              ) : (
                <Text style={{color: '#666', flex: 1}}>Select Ledger</Text>
              )}
              <TouchableOpacity
                onPress={() => setSalesDropdownVisible(prev => !prev)}>
                <Ionicons
                  name={salesDropdownVisible ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={Colors.IconColor}
                  style={{marginLeft: 8}}
                />
              </TouchableOpacity>
            </View>
          </View>

          {salesDropdownVisible && (
            <View style={styles.dropdown}>
              <View style={styles.searchBox}>
                <Ionicons
                  name="search"
                  size={18}
                  color="#8F939E"
                  style={{marginRight: 6}}
                />
                <TextInput
                  placeholder="Search for ledgers..."
                  style={styles.input}
                  value={ledgerSearch}
                  onChangeText={setLedgerSearch}
                  placeholderTextColor={Colors.secondaryText}
                />
              </View>
              <View style={styles.dropdownListSection}>
                <FlatList
                  data={filteredLedgers}
                  keyExtractor={item => item}
                  removeClippedSubviews={false}
                  scrollEnabled={false}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.customerItem}
                      onPress={() => handleLedgerSelect(item)}>
                      <Icon name="users" size={20} color="#6F7C97" />
                      <Text style={styles.customerText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            </View>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
    marginBottom: 12,
  },
  subHeading: {
    fontWeight: '500',
    marginBottom: 6,
    color: Colors.secondaryText,
    fontSize: 12,
  },
  customerBoxContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  entryLabel: {
    flex: 1,
    color: Colors.primaryTitle,
    fontSize: 14,
    fontWeight: '500',
  },
  switchBox: {
    flex: 1,
    alignItems: 'flex-end',
  },
  searchBox: {
    borderRadius: 10,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FB',
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 8,
    marginLeft: 4,
    marginRight: 4,
  },
  addCustomerBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    padding: 8,
    width: '100%',
    backgroundColor: Colors.white,
  },
  chip: {
    flexDirection: 'row',
    backgroundColor: '#F0F2F9',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dropdownListSection: {
    backgroundColor: Colors.white,
    padding: 8,
  },
  dropdownToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdown: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: Colors.black,
  },
  addNew: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    borderRadius: 6,
  },
  addNewText: {
    marginLeft: 6,
    color: Colors.secondaryText,
  },
  customerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  customerText: {
    marginLeft: 8,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // Just a small gap between the text and switch
  },
  optionalText: {
    color: Colors.secondaryText,
    fontSize: 14,
    marginRight: 4,
  },
});

export default CustomerSelector;
