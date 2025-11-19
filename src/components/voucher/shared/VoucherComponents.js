import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../../utils/Colors';

// Dummy Data
export const dummyParties = [
  'Amit Enterprises',
  'Global Traders',
  'Sharma Stores',
];
export const dummyInvoices = ['INV001', 'INV002', 'INV003'];
export const dummyBanks = ['HDFC', 'SBI', 'ICICI'];
export const dummyLedgers = ['Cash', 'Bank', 'Expenses'];
export const dummyLedgerstwo = ['Sales', 'Purchases', 'Commission'];

export const paymentMethods = ['Cash', 'Bank', 'UPI'];
export const paymentMethodIcons = {
  Cash: 'cash-outline',
  Bank: 'business-outline',
  UPI: 'logo-usd',
};

// Shared Components
export const SearchableDropdown = ({
  value,
  onChange,
  placeholder,
  data = [],
}) => {
  const [search, setSearch] = useState('');
  const [show, setShow] = useState(false);

  const filtered = useMemo(
    () =>
      data
        .filter(item => item.toLowerCase().includes(search.toLowerCase()))
        .slice(0, 3),
    [data, search],
  );

  return (
    <>
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={20} color="#8F939E" />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor="#8F939E"
          value={value}
          onChangeText={text => {
            onChange(text);
            setSearch(text);
            setShow(true);
          }}
        />
      </View>
      {show && search.length > 0 && (
        <View style={styles.dropdownOptions}>
          {filtered.map(item => (
            <TouchableOpacity
              key={item}
              style={styles.option}
              onPress={() => {
                onChange(item);
                setShow(false);
              }}>
              <Text>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </>
  );
};

export const LabeledInput = ({label, style, ...props}) => (
  <>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, style]}
      placeholderTextColor="#8F939E"
      {...props}
    />
  </>
);

export const PaymentMethodDropdown = ({
  selected,
  onSelect,
  showDropdown,
  toggleDropdown,
}) => (
  <>
    <TouchableOpacity
      style={[styles.dropdown, {justifyContent: 'space-around'}]}
      onPress={toggleDropdown}>
      <Icon name="card-outline" size={20} />
      <Text style={[styles.dropdownText, {marginLeft: 0}]}>{selected}</Text>
      <Icon name="chevron-down-outline" size={20} />
    </TouchableOpacity>

    {showDropdown && (
      <View style={styles.floatingDropdown}>
        {paymentMethods.map(method => (
          <TouchableOpacity
            key={method}
            style={styles.option}
            onPress={() => {
              onSelect(method);
              toggleDropdown();
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
              <Icon
                name={paymentMethodIcons[method] || 'card-outline'}
                size={18}
                style={{marginRight: 6}}
              />
              <Text>{method}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    )}
  </>
);

export const VoucherTypeHeader = ({icon, title, color}) => (
  <View style={styles.voucherTypeHeader}>
    <Icon name={icon} size={24} color={color} />
    <Text style={[styles.voucherTypeText, {color}]}>{title}</Text>
  </View>
);

const styles = StyleSheet.create({
  voucherTypeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  voucherTypeText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    marginTop: 16,
    marginBottom: 4,
    color: '#8F939E',
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    color: '#000',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
  },
  dropdownOptions: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: Colors.border,
    borderWidth: 1,
    marginTop: 4,
    zIndex: 100,
  },
  option: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
    backgroundColor: '#fff',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  floatingDropdown: {
    position: 'absolute',
    top: 90,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: Colors.border,
    borderWidth: 1,
    elevation: 4,
    zIndex: 999,
  },
});
