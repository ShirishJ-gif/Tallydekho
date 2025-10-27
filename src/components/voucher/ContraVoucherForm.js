import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {
  SearchableDropdown,
  LabeledInput,
  PaymentMethodDropdown,
  VoucherTypeHeader,
  dummyLedgers,
} from './shared/VoucherComponents';
import {voucherFormStyles} from './shared/VoucherStyles';

// Main Contra Voucher Form
const ContraVoucherForm = () => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Bank');
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false);

  // Inputs
  const [fromLedgerSearch, setFromLedgerSearch] = useState('');
  const [toLedgerSearch, setToLedgerSearch] = useState('');

  const togglePaymentDropdown = () =>
    setShowPaymentDropdown(!showPaymentDropdown);

  return (
    <View style={voucherFormStyles.container}>
      {/* Voucher Type Header */}
      {/* <VoucherTypeHeader
        icon="swap-horizontal-outline"
        title="Contra Voucher"
        color="#45B7D1"
      /> */}

      <Text style={voucherFormStyles.label}>From Ledger</Text>
      <SearchableDropdown
        placeholder="Search Ledger"
        value={fromLedgerSearch}
        onChange={setFromLedgerSearch}
        data={dummyLedgers}
      />

      <Text style={voucherFormStyles.label}>To Ledger</Text>
      <SearchableDropdown
        placeholder="Search Ledger"
        value={toLedgerSearch}
        onChange={setToLedgerSearch}
        data={dummyLedgers}
      />

      <View style={voucherFormStyles.row}>
        <View
          style={[voucherFormStyles.halfInput, {marginRight: 8, flex: 0.55}]}>
          <LabeledInput
            label="Amount"
            placeholder="Enter amount"
            keyboardType="numeric"
          />
        </View>
        <View style={[voucherFormStyles.halfInput, {flex: 0.45}]}>
          <Text style={voucherFormStyles.label}>Mode</Text>
          <PaymentMethodDropdown
            selected={selectedPaymentMethod}
            onSelect={setSelectedPaymentMethod}
            showDropdown={showPaymentDropdown}
            toggleDropdown={togglePaymentDropdown}
          />
        </View>
      </View>

      {/* Conditionally show Reference No. only if NOT Cash */}
      {selectedPaymentMethod !== 'Cash' && (
        <LabeledInput
          label="Reference No."
          placeholder="Enter reference number"
        />
      )}

      <LabeledInput
        label="Narration / Notes"
        placeholder="Enter Notes"
        multiline
        style={{height: 50}}
      />
    </View>
  );
};

export default ContraVoucherForm;
