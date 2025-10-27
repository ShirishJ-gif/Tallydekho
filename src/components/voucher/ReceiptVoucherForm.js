import React, {useState} from 'react';
import {View, Text} from 'react-native';
import {
  SearchableDropdown,
  LabeledInput,
  PaymentMethodDropdown,
  VoucherTypeHeader,
  dummyParties,
  dummyInvoices,
  dummyBanks,
} from './shared/VoucherComponents';
import {voucherFormStyles} from './shared/VoucherStyles';

// Main Receipt Voucher Form
const ReceiptVoucherForm = () => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('Bank');
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false);

  // Inputs
  const [partySearch, setPartySearch] = useState('');
  const [invoiceSearch, setInvoiceSearch] = useState('');
  const [bankSearch, setBankSearch] = useState('');

  const togglePaymentDropdown = () =>
    setShowPaymentDropdown(!showPaymentDropdown);

  return (
    <View style={voucherFormStyles.container}>
      {/* Voucher Type Header */}
      {/* <VoucherTypeHeader
        icon="download-outline"
        title="Receipt Voucher"
        color="#4ECDC4"
      /> */}

      {/* Party Name and Invoice */}
      <Text style={voucherFormStyles.label}>Party Name</Text>
      <SearchableDropdown
        placeholder="Search Name"
        value={partySearch}
        onChange={setPartySearch}
        data={dummyParties}
      />

      <Text style={voucherFormStyles.label}>Select Invoice</Text>
      <SearchableDropdown
        placeholder="Search Invoice"
        value={invoiceSearch}
        onChange={setInvoiceSearch}
        data={dummyInvoices}
      />

      {/* Amount and Payment Method */}
      <View style={voucherFormStyles.row}>
        <View
          style={[
            voucherFormStyles.inputWrapper,
            {flex: 0.55, marginRight: 8},
          ]}>
          <LabeledInput
            label="Amount"
            placeholder="Enter amount"
            keyboardType="numeric"
          />
        </View>

        <View style={[voucherFormStyles.inputWrapper, {flex: 0.45}]}>
          <Text style={voucherFormStyles.label}>Payment Methods</Text>
          <PaymentMethodDropdown
            selected={selectedPaymentMethod}
            onSelect={setSelectedPaymentMethod}
            showDropdown={showPaymentDropdown}
            toggleDropdown={togglePaymentDropdown}
          />
        </View>
      </View>

      {/* Conditionally show Bank Name and Ref No only if NOT Cash */}
      {selectedPaymentMethod !== 'Cash' && (
        <>
          <Text style={voucherFormStyles.label}>Bank Name</Text>
          <SearchableDropdown
            placeholder="Search Bank"
            value={bankSearch}
            onChange={setBankSearch}
            data={dummyBanks}
          />

          <LabeledInput
            label="Reference No."
            placeholder="Enter reference number"
          />
        </>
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

export default ReceiptVoucherForm;
