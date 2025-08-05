import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const logisticsTypes = ['Courier', 'Transport', 'Freight', 'Custom'];
const taxOptions = ['Applied to All Logistics Entries', 'Excluded', 'Included'];

const QuotationDetails = () => {
  const [selectedType, setSelectedType] = useState('Courier');
  const [showTypeList, setShowTypeList] = useState(false);

  const [amount, setAmount] = useState('');
  const [tracking, setTracking] = useState('');
  const [remarks, setRemarks] = useState('');
  const [selectedTax, setSelectedTax] = useState(taxOptions[0]);
  const [showTaxList, setShowTaxList] = useState(false);

  const renderDropdown = (options, onSelect, selectedValue) => (
    <View style={styles.dropdownList}>
      {options.map((item, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => {
            onSelect(item);
            setShowTypeList(false);
            setShowTaxList(false);
          }}
          style={styles.dropdownItem}>
          <View style={styles.dropdownItemRow}>
            <Icon name="cube-outline" size={18} color="#555" />
            <Text style={styles.dropdownItemText}>{item}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Logistics/Shipping</Text>
      <Text style={styles.subtitle}>Fill The Form For Information</Text>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Add Logistics Entry</Text>

        <TouchableOpacity>
          <Icon name="add" size={22} color="#555" />
        </TouchableOpacity>
      </View>
      <Text style={[styles.subtitle, {marginTop: 3}]}>Logistics Type</Text>

      {/* Logistics Type Dropdown */}
      <View style={styles.dropdownContainer}>
        <View style={styles.inputBox}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowTypeList(!showTypeList);
              setShowTaxList(false);
            }}>
            <Icon name="cube-outline" size={18} color="#555" />
            <Text style={styles.dropdownText}>{selectedType}</Text>
            <Icon name="chevron-down" size={18} color="#555" />
          </TouchableOpacity>
        </View>
        {showTypeList &&
          renderDropdown(logisticsTypes, setSelectedType, selectedType)}
      </View>

      {/* Amount */}
      <Text style={[styles.subtitlenew]}>Amount</Text>
      <TextInput
        style={[styles.inputBox, {marginBottom: 6}]}
        placeholder="123"
        keyboardType="numeric"
        placeholderTextColor={'#8F939E'}
        value={amount}
        onChangeText={setAmount}
      />

      {/* Tracking Number */}
      <Text style={[styles.subtitlenew]}>Tracking Number (Optional)</Text>
      <TextInput
        style={[styles.inputBox, {marginBottom: 6}]}
        placeholder="-"
        value={tracking}
        placeholderTextColor={'#8F939E'}
        onChangeText={setTracking}
      />

      {/* Remarks */}
      <Text style={[styles.subtitlenew]}>Remarks (Optional)</Text>
      <TextInput
        style={[styles.inputBox, {marginBottom: 6}]}
        placeholder="-"
        value={remarks}
        placeholderTextColor={'#8F939E'}
        onChangeText={setRemarks}
      />

      {/* Tax on Logistics Dropdown */}
      <Text style={[styles.subtitle]}>Tax on Logistics</Text>
      <View style={styles.dropdownContainer}>
        <View style={styles.inputBox}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowTaxList(!showTaxList);
              setShowTypeList(false);
            }}>
            <Text style={styles.dropdownText}>{selectedTax}</Text>
            <Icon name="chevron-down" size={18} color="#555" />
          </TouchableOpacity>
        </View>
        {showTaxList && renderDropdown(taxOptions, setSelectedTax, selectedTax)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#fff',
    flex: 1,
    marginTop: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    color: '#494D58',
  },
  subtitle: {
    fontSize: 13,
    color: '#8F939E',
    marginBottom: 15,
  },
  subtitlenew: {
    fontSize: 13,
    color: '#8F939E',
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#494D58',
  },
  dropdownContainer: {
    marginBottom: 10,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#fff',
    fontSize: 14,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    marginLeft: 2,
    fontSize: 14,
    color: '#494D58',
    flex: 1,
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 4,
    paddingVertical: 8,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#494D58',
    marginLeft: 8,
  },
  dropdownItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default QuotationDetails;
