import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AmountInputWithCurrency from '../notes/AmountWithCurrency';
import Ionicons from 'react-native-vector-icons/Ionicons';

const TransactionDetails = ({
  showDate = true,
  showDebit = true,
  showCredit = true,
  showVoucherNumber = true,
  showAmountBoxAtTop = false,
  showAmountBoxAtBottom = true,
  labelDate = 'Date',
  labelDebit = 'Debit Bank Account',
  labelCredit = 'Credit Bank Account',
  labelAmount = 'Amount',
}) => {
  const [voucherNumber, setVoucherNumber] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Transaction Details</Text>

      {showVoucherNumber && (
        <>
          <Text style={styles.label}>Voucher Number</Text>
          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="***************"
            placeholderTextColor={'#8F939E'}
            value={voucherNumber}
            onChangeText={setVoucherNumber}
          />
        </>
      )}

      {showDate && (
        <>
          <Text style={styles.label}>{labelDate}</Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.placeholder}>Select Date</Text>
          </TouchableOpacity>
        </>
      )}

      {showAmountBoxAtTop && (
        <>
          <AmountInputWithCurrency label="Transfer Amount" />
        </>
      )}

      {showDebit && (
        <>
          <Text style={styles.label}>{labelDebit}</Text>
          <TouchableOpacity style={styles.dropdown}>
            <View style={styles.row}>
              <Text style={styles.placeholder}>Customer A</Text>
              <Ionicons name="chevron-down" size={16} color="#6e7191" />
            </View>
          </TouchableOpacity>
        </>
      )}

      {showCredit && (
        <>
          <Text style={styles.label}>{labelCredit}</Text>
          <TouchableOpacity style={styles.dropdown}>
            <View style={styles.row}>
              <Text style={styles.placeholder}>Customer A</Text>
              <Ionicons name="chevron-down" size={16} color="#6e7191" />
            </View>
          </TouchableOpacity>
        </>
      )}
      {showAmountBoxAtBottom && (
        <>
          <AmountInputWithCurrency />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  header: {
    fontWeight: '600',
    marginVertical: 6,
    color: '#494D58',
    fontSize: 16,
  },
  placeholder: {
    color: '#8F939E',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    marginVertical: 6,
    color: '#8F939E',
    fontSize: 12,
    fontWeight: '400',
  },
  input: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    color: '#8F939E',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 8,
    padding: 12,
    justifyContent: 'center',
    marginBottom: 10,
  },
});

export default TransactionDetails;
