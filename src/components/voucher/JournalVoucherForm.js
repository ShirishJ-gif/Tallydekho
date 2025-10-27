import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {
  SearchableDropdown,
  LabeledInput,
  VoucherTypeHeader,
  dummyLedgerstwo,
} from './shared/VoucherComponents';
import {voucherFormStyles} from './shared/VoucherStyles';

// Main Journal Voucher Form
const JournalVoucherForm = () => {
  // Inputs
  const [debitLedgerSearch, setDebitLedgerSearch] = useState('');
  const [creditLedgerSearch, setCreditLedgerSearch] = useState('');

  return (
    <View style={voucherFormStyles.container}>
      {/* Voucher Type Header */}
      {/* <VoucherTypeHeader
        icon="book-outline"
        title="Journal Voucher"
        color="#96CEB4"
      /> */}

      <Text style={voucherFormStyles.label}>Debit Ledger</Text>
      <SearchableDropdown
        placeholder="Search Ledger"
        value={debitLedgerSearch}
        onChange={setDebitLedgerSearch}
        data={dummyLedgerstwo}
      />

      <Text style={voucherFormStyles.label}>Credit Ledger</Text>
      <SearchableDropdown
        placeholder="Search Ledger"
        value={creditLedgerSearch}
        onChange={setCreditLedgerSearch}
        data={dummyLedgerstwo}
      />

      <LabeledInput
        label="Amount"
        placeholder="Enter amount"
        keyboardType="numeric"
      />

      <LabeledInput
        label="Narration / Notes"
        placeholder="Enter Notes"
        multiline
        style={{height: 50}}
      />
    </View>
  );
};

export default JournalVoucherForm;
