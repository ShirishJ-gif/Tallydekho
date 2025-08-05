import React, {useState, useMemo, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AddVendorModal from '../Sales-purchaseInvoice/VendorModal';
import Colors from '../../utils/Colors';

const SearchCustomer = ({
  label = 'Customer Name',
  peopleList = [],
  onCustomerSelect,
  vendorModalHeader = 'Add New Customer',
  showShippingAddress = true,
  enableAddCustomer = true,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const inputRef = useRef(null);
  const filteredPeople = useMemo(() => {
    return peopleList.filter(person =>
      person.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, peopleList]);

  const handleSelectCustomer = customer => {
    setSelectedCustomer(customer);
    setSearchQuery('');
    onCustomerSelect && onCustomerSelect(customer);

    inputRef.current?.blur(); // ✅ Blur the TextInput
    Keyboard.dismiss(); // ✅ Ensure the keyboard closes
  };

  return (
    <View style={{marginTop: 8}}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.searchContainer}>
        <Icon
          name="search-outline"
          size={20}
          color="#8F939E"
          style={styles.iconLeft}
        />
        <TextInput
          ref={inputRef}
          value={selectedCustomer || searchQuery}
          onChangeText={text => {
            setSearchQuery(text);
            setSelectedCustomer('');
          }}
          placeholder="Search Customer"
          placeholderTextColor="#8F939E"
          style={styles.input1}
        />

        {enableAddCustomer && (
          <>
            <View style={styles.divider} />
            <TouchableOpacity onPress={() => setShowVendorModal(true)}>
              <Icon
                name="add-outline"
                size={24}
                color="#8F939E"
                style={styles.iconRight}
              />
            </TouchableOpacity>
          </>
        )}
      </View>

      {searchQuery.trim().length > 1 && filteredPeople.length > 0 ? (
        filteredPeople.map((customer, index) => (
          <TouchableOpacity
            key={index}
            style={styles.resultItem}
            onPress={() => handleSelectCustomer(customer)}>
            <Icon
              name="person-outline"
              size={18}
              color="#444"
              style={{marginRight: 8}}
            />
            <Text style={styles.resultText}>{customer}</Text>
          </TouchableOpacity>
        ))
      ) : searchQuery.trim().length > 1 ? (
        <Text style={styles.noResult}>No results found</Text>
      ) : null}

      {enableAddCustomer && (
        <AddVendorModal
          visible={showVendorModal}
          onClose={() => setShowVendorModal(false)}
          showShippingAddress={showShippingAddress}
          showfirstButton={false}
          showSecondButton={true}
          headerText={vendorModalHeader}
          vendorNameLabel="Name"
          placeholderName="Party A"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '400',
    color: Colors.secondaryText,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    paddingVertical: 1,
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
  divider: {
    width: 1,
    height: 20,
    backgroundColor: '#ccc',
    marginRight: 8,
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
    marginTop: 6,
    color: Colors.secondaryText,
    fontSize: 12,
  },
});

export default SearchCustomer;
