import React, {useState, useEffect} from 'react';

import {View, Text, StyleSheet, ScrollView, TextInput} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

// Common Voucher Component
const CommonVoucher = ({data, voucherType}) => {
  const renderVoucherFields = () => {
    switch (voucherType) {
      case 'payment':
        return (
          <>
            {/* Voucher Number - with background */}
            <View style={styles.fieldContainerWithBg}>
              <Text style={styles.fieldLabel}>Voucher Number</Text>
              <Text style={styles.fieldValue}>{data.voucherNumber}</Text>
            </View>

            {/* Date - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{data.date}</Text>
            </View>

            {/* Mode - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Mode</Text>
              <Text style={styles.fieldValue}>
                {data.modeBank} <Text style={styles.dotSeparator}>•</Text>{' '}
                {data.modeRefNo}
              </Text>
            </View>

            {/* Paid to - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Paid to</Text>
              <Text style={styles.fieldValue}>{data.paidTo}</Text>
            </View>

            {/* Payment Reference - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Payment Reference</Text>
              <Text style={styles.fieldValue}>{data.paymentReference}</Text>
            </View>

            {/* Amount - with background */}
            <View style={styles.amountRow}>
              <Text style={styles.fieldLabel}>Amount</Text>
              <Text style={styles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      case 'receipt':
        return (
          <>
            {/* Voucher Number - with background */}
            <View style={styles.fieldContainerWithBg}>
              <Text style={styles.fieldLabel}>Voucher Number</Text>
              <Text style={styles.fieldValue}>{data.voucherNumber}</Text>
            </View>

            {/* Date - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{data.date}</Text>
            </View>

            {/* Mode - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Mode</Text>
              <Text style={styles.fieldValue}>
                {data.modeBank} <Text style={styles.dotSeparator}>•</Text>{' '}
                {data.modeRefNo}
              </Text>
            </View>

            {/* Received From - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Received From</Text>
              <Text style={styles.fieldValue}>{data.receivedFrom}</Text>
            </View>

            {/* Payment Reference - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Payment Reference</Text>
              <Text style={styles.fieldValue}>{data.paymentReference}</Text>
            </View>

            {/* Amount - with background */}
            <View style={styles.amountRow}>
              <Text style={styles.fieldLabel}>Amount</Text>
              <Text style={styles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      case 'contra':
        return (
          <>
            {/* Voucher Number - with background */}
            <View style={styles.fieldContainerWithBg}>
              <Text style={styles.fieldLabel}>Voucher Number</Text>
              <Text style={styles.fieldValue}>{data.voucherNumber}</Text>
            </View>

            {/* Date - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{data.date}</Text>
            </View>

            {/* Type - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Type</Text>
              <Text style={styles.fieldValue}>{data.type}</Text>
            </View>

            {/* From - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>From</Text>
              <Text style={styles.fieldValue}>{data.from}</Text>
            </View>

            {/* To - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>To</Text>
              <Text style={styles.fieldValue}>{data.to}</Text>
            </View>

            {/* Amount - with background */}
            <View style={styles.amountRow}>
              <Text style={styles.fieldLabel}>Amount</Text>
              <Text style={styles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      case 'journal':
        return (
          <>
            {/* Voucher Number - with background */}
            <View style={styles.fieldContainerWithBg}>
              <Text style={styles.fieldLabel}>Voucher Number</Text>
              <Text style={styles.fieldValue}>{data.voucherNumber}</Text>
            </View>

            {/* Date - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{data.date}</Text>
            </View>

            {/* From - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>From</Text>
              <Text style={styles.fieldValue}>{data.from}</Text>
            </View>

            {/* To - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>To</Text>
              <Text style={styles.fieldValue}>{data.to}</Text>
            </View>

            {/* Amount - with background */}
            <View style={styles.amountRow}>
              <Text style={styles.fieldLabel}>Amount</Text>
              <Text style={styles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.voucherContainer}>
      {renderVoucherFields()}

      {/* Narration Section */}
      <View style={styles.narrationSection}>
        <Text style={styles.narrationLabel}>Narration</Text>
        <TextInput
          style={styles.narrationInput}
          placeholder="Enter narration..."
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={3}
          defaultValue={data.narration}
        />
      </View>
    </View>
  );
};

const Vouchers = ({route, navigation}) => {
  const [voucherType, setVoucherType] = useState('payment');

  useEffect(() => {
    if (route.params?.type) {
      setVoucherType(route.params.type);
    }
  }, [route.params]);

  // Mock voucher data for each type
  const voucherData = {
    payment: {
      voucherNumber: 'SO-00637',
      date: '10 Jul 2025',
      modeBank: 'Bank - HDFC CA-1234',
      modeRefNo: 'Ref No - UTR 214589763',
      paidTo: 'Axis Steel',
      paymentReference: 'IV-87087',
      amount: '₹4,123.00',
      narration: '',
    },
    receipt: {
      voucherNumber: 'SO-00637',
      date: '10 Jul 2025',
      modeBank: 'Bank - HDFC CA-1234',
      modeRefNo: 'Ref No - UTR 214589763',
      receivedFrom: 'Axis Steel',
      paymentReference: 'IV-87087',
      amount: '₹4,123.00',
      narration: '',
    },
    contra: {
      voucherNumber: 'CON-0044',
      date: '09 Jul 2025',
      type: 'Cash to bank',
      from: 'Cash In Hand',
      to: 'HDFC Bank CA-1234',
      amount: '₹4,123.00',
      narration: '',
    },
    journal: {
      voucherNumber: 'JV-0312',
      date: '10 Jul 2025',
      from: 'ICICI Bank CA-0123',
      to: 'HDFC Bank CA-1234',
      amount: '₹4,123.00',
      narration: '',
    },
  };

  const getVoucherTitle = () => {
    switch (voucherType) {
      case 'payment':
        return 'Payment';
      case 'receipt':
        return 'Receipt';
      case 'contra':
        return 'Contra';
      case 'journal':
        return 'Journal';
      default:
        return 'Voucher';
    }
  };

  const getButtonText = () => {
    switch (voucherType) {
      case 'payment':
        return 'Share';
      case 'receipt':
        return 'Share';
      case 'contra':
        return 'Share';
      case 'journal':
        return 'Share';
      default:
        return 'Share';
    }
  };

  return (
    <View style={styles.mainContainer}>
      <Header
        title={getVoucherTitle()}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <CommonVoucher
            data={voucherData[voucherType]}
            voucherType={voucherType}
          />
        </View>
      </ScrollView>

      {/* Spacer between card and button */}
      <View style={styles.bottomSpacer} />

      <CustomBottomButton buttonText={getButtonText()} />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  container: {
    flex: 1,
    padding: 12,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  voucherContainer: {
    backgroundColor: '#FFFFFF',
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111111',
  },
  narrationSection: {
    marginTop: 10,
  },
  narrationLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  narrationInput: {
    fontSize: 14,
    color: '#111827',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    minHeight: 50,
    textAlignVertical: 'top',
    backgroundColor: '#FFFFFF',
  },
  bottomSpacer: {
    height: 5,
  },
  fieldContainerWithBg: {
    backgroundColor: '#F4F5FA',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  fieldContainerWhite: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    borderRadius: 8,
    padding: 12,
  },
  dotSeparator: {
    color: '#9CA3AF',
    fontSize: 14,
    fontWeight: '400',
  },
});

export default Vouchers;
