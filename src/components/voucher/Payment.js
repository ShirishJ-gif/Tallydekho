import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Colors from '../../utils/Colors';
import CustomDatePicker from '../Sales-purchaseInvoice/CustomDatePicker';
import AmountInputWithCurrency from '../notes/AmountWithCurrency';
import Icon from 'react-native-vector-icons/Feather';
import CustomCalendar from '../../pages/Calender';

const PaymentComponent = () => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [chequeNumber, setChequeNumber] = useState('');
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false);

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

  const RadioButton = ({selected}) => (
    <View
      style={{
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {selected && (
        <View
          style={{
            height: 8,
            width: 8,
            borderRadius: 4,
            backgroundColor: '#16C47F',
          }}
        />
      )}
    </View>
  );

  const renderBankSelection = label => (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.dropdown}>
        {banks.map(bank => (
          <TouchableOpacity
            key={bank}
            onPress={() => setSelectedBank(bank)}
            style={styles.dropdownItem}>
            <View style={styles.dropdownItemContent}>
              {/* Bank Name */}
              <Text style={styles.dropdownItemText}>{bank}</Text>

              {/* Radio button aligned to right */}
              <View style={{flex: 1, alignItems: 'flex-end'}}>
                <RadioButton selected={selectedBank === bank} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Payment</Text>

      <Text style={styles.label}>Date</Text>

      {/* <CustomDatePicker/> */}

      <View style={styles.dateBox}>
        <CustomCalendar
          width="100%"
          label="Date"
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        />
      </View>

      <AmountInputWithCurrency label="Payment amount" />

      <Text style={[styles.label, {marginTop: 6}]}>Payment Method</Text>

      <TouchableOpacity
        style={styles.selectField}
        onPress={() => setShowPaymentDropdown(!showPaymentDropdown)}>
        <View style={styles.selectFieldContent}>
          <Text
            style={[
              styles.selectFieldText,
              !paymentMethod && {color: '#8F939E'},
            ]}>
            {paymentMethod ? paymentMethod : 'Select Payment Method'}
          </Text>

          <Icon
            name={showPaymentDropdown ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#8F939E"
          />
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
                setSelectedBank('');
                setChequeNumber('');
              }}
              style={styles.dropdownItem}>
              <View style={styles.dropdownItemContent}>
                <RadioButton selected={paymentMethod === method} />
                <Text style={styles.dropdownItemText}>{method}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Conditionally render bank selection */}
      {(paymentMethod === 'Bank Transfer' || paymentMethod === 'Bank Cheque') &&
        renderBankSelection(
          paymentMethod === 'Bank Transfer'
            ? 'Select Bank (for Bank Transfer)'
            : 'Select Bank (for Bank Cheque)',
        )}

      {/* Conditionally render cheque number input only for Bank Cheque */}
      {paymentMethod === 'Bank Cheque' && (
        <>
          <Text style={styles.labelDifferent}>Cheque Number</Text>
          <TextInput
            placeholder="Enter Cheque Number"
            placeholderTextColor="#8F939E"
            value={chequeNumber}
            onChangeText={setChequeNumber}
            style={styles.inputBox}
          />
        </>
      )}
    </ScrollView>
  );
};

const styles = {
  container: {
    padding: 12,
    backgroundColor: '#fff',
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  selectFieldContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  selectFieldText: {
    fontSize: 14,
    color: '#494D58',
    fontWeight: '400',
  },

  sectionTitle: {
    color: '#494D58',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    color: '#8F939E',
    fontSize: 12,
    fontWeight: '400',
    marginBottom: 10,
  },
  labelDifferent: {
    color: '#8F939E',
    fontSize: 12,
    fontWeight: '400',
    marginTop: 6,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  dropdown: {
    marginTop: 8,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginBottom: 8,
  },
  dropdownItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownItemText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '400',
  },
  bankLogo: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 10,
  },
  dateBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
};

export default PaymentComponent;
