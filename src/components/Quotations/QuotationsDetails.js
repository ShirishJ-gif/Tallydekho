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
import QuotationStyles from './css/QuotationStyles';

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
    <View style={QuotationStyles.dropdownList}>
      {options.map((item, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => {
            onSelect(item);
            setShowTypeList(false);
            setShowTaxList(false);
          }}
          style={QuotationStyles.dropdownItem}>
          <View style={QuotationStyles.dropdownItemRow}>
            <Icon name="cube-outline" size={18} color="#555" />
            <Text style={QuotationStyles.dropdownItemText}>{item}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={QuotationStyles.containerWithFlex}>
      <Text style={QuotationStyles.title16}>Logistics/Shipping</Text>
      <Text style={QuotationStyles.subtitle13}>
        Fill The Form For Information
      </Text>

      <View style={QuotationStyles.sectionHeader}>
        <Text style={QuotationStyles.sectionTitle}>Add Logistics Entry</Text>

        <TouchableOpacity>
          <Icon name="add" size={22} color="#555" />
        </TouchableOpacity>
      </View>
      <Text style={[QuotationStyles.subtitle13, {marginTop: 3}]}>
        Logistics Type
      </Text>

      {/* Logistics Type Dropdown */}
      <View style={QuotationStyles.dropdownContainer}>
        <View style={QuotationStyles.inputBox}>
          <TouchableOpacity
            style={QuotationStyles.dropdown}
            onPress={() => {
              setShowTypeList(!showTypeList);
              setShowTaxList(false);
            }}>
            <Icon name="cube-outline" size={18} color="#555" />
            <Text style={QuotationStyles.dropdownText}>{selectedType}</Text>
            <Icon name="chevron-down" size={18} color="#555" />
          </TouchableOpacity>
        </View>
        {showTypeList &&
          renderDropdown(logisticsTypes, setSelectedType, selectedType)}
      </View>

      {/* Amount */}
      <Text style={[QuotationStyles.subtitleNew]}>Amount</Text>
      <TextInput
        style={[QuotationStyles.inputBox, {marginBottom: 6}]}
        placeholder="123"
        keyboardType="numeric"
        placeholderTextColor={'#8F939E'}
        value={amount}
        onChangeText={setAmount}
      />

      {/* Tracking Number */}
      <Text style={[QuotationStyles.subtitleNew]}>
        Tracking Number (Optional)
      </Text>
      <TextInput
        style={[QuotationStyles.inputBox, {marginBottom: 6}]}
        placeholder="-"
        value={tracking}
        placeholderTextColor={'#8F939E'}
        onChangeText={setTracking}
      />

      {/* Remarks */}
      <Text style={[QuotationStyles.subtitleNew]}>Remarks (Optional)</Text>
      <TextInput
        style={[QuotationStyles.inputBox, {marginBottom: 6}]}
        placeholder="-"
        value={remarks}
        placeholderTextColor={'#8F939E'}
        onChangeText={setRemarks}
      />

      {/* Tax on Logistics Dropdown */}
      <Text style={[QuotationStyles.subtitle13]}>Tax on Logistics</Text>
      <View style={QuotationStyles.dropdownContainer}>
        <View style={QuotationStyles.inputBox}>
          <TouchableOpacity
            style={QuotationStyles.dropdown}
            onPress={() => {
              setShowTaxList(!showTaxList);
              setShowTypeList(false);
            }}>
            <Text style={QuotationStyles.dropdownText}>{selectedTax}</Text>
            <Icon name="chevron-down" size={18} color="#555" />
          </TouchableOpacity>
        </View>
        {showTaxList && renderDropdown(taxOptions, setSelectedTax, selectedTax)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // All styles moved to QuotationStyles.js
});

export default QuotationDetails;
