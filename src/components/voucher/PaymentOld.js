import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; // Make sure you install react-native-vector-icons
import Colors from '../../utils/Colors';
import CustomDatePicker from '../Sales-purchaseInvoice/CustomDatePicker';
import AmountInputWithCurrency from '../notes/AmountWithCurrency';

const PaymentComponentOld = () => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false);

  const [selectedBank, setSelectedBank] = useState('');
  const [showBankDropdown, setShowBankDropdown] = useState(false);

  const [selectedBankTransfer, setSelectedBankTransfer] = useState('');
  const [chequeNumber, setChequeNumber] = useState('');

  const banks = [
    'Kotak Mahindra Bank',
    'Standard Chartered',
    'Union Bank of India',
    'SBI',
  ];

  const paymentMethods = [
    'Cash',
    'Credit Card',
    'Bank Transfer',
    'Bank Cheque',
  ];

  // Small reusable radio button with color highlight
  const RadioButton = ({selected}) => (
    <View
      style={{
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: selected ? Colors.primary : 'transparent',
      }}>
      {selected && (
        <View
          style={{
            height: 8,
            width: 8,
            borderRadius: 4,
            backgroundColor: '#fff',
          }}
        />
      )}
    </View>
  );

  return (
    <ScrollView
      style={{
        padding: 12,
        backgroundColor: '#fff',
        marginTop: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
      }}>
      <Text style={styles.sectionTitle}>Payment</Text>

      <Text style={styles.label}>Date</Text>
      <View style={{marginTop: 4}}>
        <CustomDatePicker />
      </View>

      <View style={{marginTop: 12}}>
        <AmountInputWithCurrency label="Payment amount" />
      </View>

      {/* Payment Method Dropdown */}
      <Text style={styles.label}>Payment Method</Text>
      <TouchableOpacity
        onPress={() => setShowPaymentDropdown(!showPaymentDropdown)}
        style={styles.inputBox}>
        <View style={styles.inputContent}>
          <Text style={{color: paymentMethod ? Colors.text : '#8F939E'}}>
            {paymentMethod || 'Select payment method'}
          </Text>
          <Icon name="chevron-down" size={20} color="#8F939E" />
        </View>
      </TouchableOpacity>

      {showPaymentDropdown && (
        <View style={styles.dropdown}>
          {paymentMethods.map(method => (
            <TouchableOpacity
              key={method}
              onPress={() => {
                setPaymentMethod(method);
                setShowPaymentDropdown(false);
              }}
              style={[
                styles.dropdownItem,
                paymentMethod === method && {backgroundColor: '#E6F0FF'},
              ]}>
              <View style={styles.dropdownItemContent}>
                <RadioButton selected={paymentMethod === method} />
                <Text style={{marginLeft: 10}}>{method}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Bank Transfer Options */}
      {paymentMethod === 'Bank Transfer' && (
        <>
          <Text style={styles.label}>Select Bank:</Text>
          {banks.map(bank => (
            <TouchableOpacity
              key={bank}
              onPress={() => setSelectedBankTransfer(bank)}
              style={[
                styles.dropdownItem,
                selectedBankTransfer === bank && {backgroundColor: '#E6F0FF'},
              ]}>
              <View style={styles.dropdownItemContent}>
                <RadioButton selected={selectedBankTransfer === bank} />
                <Text style={{marginLeft: 10}}>{bank}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </>
      )}

      {/* Bank Cheque Options */}
      {paymentMethod === 'Bank Cheque' && (
        <>
          <Text style={styles.label}>Select Bank</Text>

          <TouchableOpacity
            onPress={() => setShowBankDropdown(!showBankDropdown)}
            style={styles.inputBox}>
            <View style={styles.inputContent}>
              <Text style={{color: selectedBank ? Colors.text : '#8F939E'}}>
                {selectedBank || 'Select Bank'}
              </Text>
              <Icon name="chevron-down" size={20} color="#8F939E" />
            </View>
          </TouchableOpacity>

          {showBankDropdown && (
            <View style={styles.dropdown}>
              {banks.map(bank => (
                <TouchableOpacity
                  key={bank}
                  onPress={() => {
                    setSelectedBank(bank);
                    setShowBankDropdown(false);
                  }}
                  style={[
                    styles.dropdownItem,
                    selectedBank === bank && {backgroundColor: '#E6F0FF'},
                  ]}>
                  <View style={styles.dropdownItemContent}>
                    <RadioButton selected={selectedBank === bank} />
                    <Text style={{marginLeft: 10}}>{bank}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <Text style={styles.label}>Cheque Number</Text>
          <TextInput
            placeholder="Enter Cheque Number"
            placeholderTextColor={'#8F939E'}
            value={chequeNumber}
            onChangeText={setChequeNumber}
            style={[styles.inputBox, {marginTop: 10}]}
          />
        </>
      )}
    </ScrollView>
  );
};

const styles = {
  sectionTitle: {
    color: '#494D58',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  label: {
    color: '#8F939E',
    fontSize: 12,
    fontWeight: '400',
    marginTop: 12,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  inputContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdown: {
    marginTop: 5,
    backgroundColor: '#fff',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  dropdownItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
};

export default PaymentComponentOld;
