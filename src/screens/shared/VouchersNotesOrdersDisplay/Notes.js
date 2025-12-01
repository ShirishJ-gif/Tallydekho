import React, {useState, useEffect} from 'react';

import {View, Text, StyleSheet, ScrollView, TextInput} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import VoucherDisplayStyles from './css/VoucherDisplayStyles';

// Common Note Component
const CommonNote = ({data, noteType}) => {
  const renderNoteFields = () => {
    switch (noteType) {
      case 'credit':
        return (
          <>
            {/* Voucher Number - with background */}
            <View style={VoucherDisplayStyles.fieldContainerWithBg}>
              <Text style={VoucherDisplayStyles.fieldLabel}>
                Voucher Number
              </Text>
              <Text style={VoucherDisplayStyles.fieldValue}>
                {data.voucherNumber}
              </Text>
            </View>

            {/* Date - white background with border */}
            <View style={VoucherDisplayStyles.fieldContainerWhite}>
              <Text style={VoucherDisplayStyles.fieldLabel}>Date</Text>
              <Text style={VoucherDisplayStyles.fieldValue}>{data.date}</Text>
            </View>

            {/* Customer - white background with border */}
            <View style={VoucherDisplayStyles.fieldContainerWhite}>
              <Text style={VoucherDisplayStyles.fieldLabel}>Customer</Text>
              <Text style={VoucherDisplayStyles.fieldValue}>
                {data.customer}
              </Text>
            </View>

            {/* Against - white background with border */}
            <View style={VoucherDisplayStyles.fieldContainerWhite}>
              <Text style={VoucherDisplayStyles.fieldLabel}>Against</Text>
              <Text style={VoucherDisplayStyles.fieldValue}>
                {data.against}
              </Text>
            </View>

            {/* Item Details Table */}
            <View style={VoucherDisplayStyles.tableContainer}>
              <View style={VoucherDisplayStyles.tableHeader}>
                <Text style={VoucherDisplayStyles.tableHeaderSerial}>#</Text>
                <Text style={VoucherDisplayStyles.tableHeaderItem}>ITEM</Text>
                <Text style={VoucherDisplayStyles.tableHeaderQty}>QTY</Text>
                <Text style={VoucherDisplayStyles.tableHeaderPrice}>PRICE</Text>
              </View>
              {data.items.map((item, index) => (
                <View key={index} style={VoucherDisplayStyles.tableRow}>
                  <Text style={VoucherDisplayStyles.tableCellSerial}>
                    {item.srNo}
                  </Text>
                  <Text style={VoucherDisplayStyles.tableCellItem}>
                    {item.name}
                  </Text>
                  <Text style={VoucherDisplayStyles.tableCellQty}>
                    {item.quantity}
                  </Text>
                  <Text style={VoucherDisplayStyles.tableCellPrice}>
                    {item.price}
                  </Text>
                </View>
              ))}
            </View>

            {/* Amount - with background */}
            <View style={VoucherDisplayStyles.amountRowWithBorder}>
              <Text style={VoucherDisplayStyles.fieldLabel}>Amount</Text>
              <Text style={VoucherDisplayStyles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      case 'debit':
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

            {/* Supplier - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Supplier</Text>
              <Text style={styles.fieldValue}>{data.supplier}</Text>
            </View>

            {/* Against - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Against</Text>
              <Text style={styles.fieldValue}>{data.against}</Text>
            </View>

            {/* Item Details Table */}
            <View style={styles.tableContainer}>
              <View style={styles.tableHeader}>
                <Text style={styles.tableHeaderSerial}>#</Text>
                <Text style={styles.tableHeaderItem}>ITEM</Text>
                <Text style={styles.tableHeaderPrice}>PRICE</Text>
              </View>
              {data.items.map((item, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={styles.tableCellSerial}>{item.srNo}</Text>
                  <Text style={styles.tableCellItem}>{item.name}</Text>
                  <Text style={styles.tableCellPrice}>{item.price}</Text>
                </View>
              ))}
            </View>
            {/* Amount - with background */}
            <View style={styles.amountRow}>
              <Text style={styles.fieldLabel}>Amount</Text>
              <Text style={styles.fieldValue}>{data.amount}</Text>
            </View>
          </>
        );

      case 'delivery':
        return (
          <>
            {/* Voucher Number - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Voucher Number</Text>
              <Text style={styles.fieldValue}>{data.voucherNumber}</Text>
            </View>

            {/* Date - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{data.date}</Text>
            </View>

            {/* Customer - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Customer</Text>
              <Text style={styles.fieldValue}>{data.customer}</Text>
            </View>

            {/* Dispatch From - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Dispatch From</Text>
              <Text style={styles.fieldValue}>{data.dispatchFrom}</Text>
            </View>

            {/* Ship to - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Ship to</Text>
              <Text style={styles.fieldValue}>{data.shipTo}</Text>
            </View>

            {/* Dispatch Mode - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Dispatch Mode</Text>
              <Text style={styles.fieldValue}>{data.dispatchMode}</Text>
            </View>

            {/* Vehicle / LR - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Vehicle / LR</Text>
              <Text style={styles.fieldValue}>
                {data.vehicle} <Text style={styles.dashSeparator}>-</Text>{' '}
                {data.lrNumber}
              </Text>
            </View>

            {/* Against SO - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Against SO</Text>
              <Text style={styles.fieldValue}>{data.againstSO}</Text>
            </View>

            {/* Item Details Table */}
            <View style={styles.tableContainer}>
              <View style={styles.tableHeader}>
                <Text style={styles.tableHeaderSerial}>#</Text>
                <Text style={styles.tableHeaderItem}>ITEM</Text>
                <Text style={styles.tableHeaderQty}>QTY</Text>
              </View>
              {data.items.map((item, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={styles.tableCellSerial}>{item.srNo}</Text>
                  <Text style={styles.tableCellItem}>{item.name}</Text>
                  <Text style={styles.tableCellQty}>{item.quantity}</Text>
                </View>
              ))}
            </View>

            {/* Summary Totals - white background with border */}
            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Total Packages</Text>
              <Text style={styles.fieldValue}>{data.totalPackages}</Text>
            </View>

            <View style={styles.fieldContainerWhite}>
              <Text style={styles.fieldLabel}>Total Quantity</Text>
              <Text style={styles.fieldValue}>{data.totalQuantity}</Text>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.noteContainer}>
      {renderNoteFields()}

      {/* Narration Section */}
      <View style={VoucherDisplayStyles.narrationSection}>
        <Text style={VoucherDisplayStyles.narrationLabel}>Narration</Text>
        <TextInput
          style={VoucherDisplayStyles.narrationInput}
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

const Notes = ({route, navigation}) => {
  const [noteType, setNoteType] = useState('credit');

  useEffect(() => {
    if (route.params?.type) {
      setNoteType(route.params.type);
    }
  }, [route.params]);

  // Mock note data for each type
  const noteData = {
    credit: {
      voucherNumber: 'CN-00712',
      date: '09 Jul 2025',
      customer: 'XYZ Retail',
      against: 'INV-30922',
      items: [
        {
          srNo: '1',
          name: 'HR-Sheet 2..',
          quantity: '10 pcs x 550',
          price: '-₹550,500',
        },
        {srNo: '2', name: 'GST 18%', quantity: '', price: '-₹99,000'},
      ],
      amount: '₹649,000',
      narration: '',
    },
    debit: {
      voucherNumber: 'DN-00112',
      date: '07 Jul 2025',
      supplier: 'ABC Steel',
      against: 'PINV-20509',
      items: [
        {
          srNo: '1',
          name: 'Quality claim charge',
          quantity: '',
          price: '-₹100,000',
        },
        {srNo: '2', name: 'GST 18%', quantity: '', price: '-₹18,000'},
      ],
      amount: '₹118,000',
      narration: '',
    },
    delivery: {
      voucherNumber: 'DN-00418',
      date: '09 Jul 2025 - 14:15',
      customer: 'ABC Traders',
      dispatchFrom: 'Warehouse Sitapura-2',
      shipTo: '52, MIDC, Nashik - 422 010',
      dispatchMode: 'By Road',
      vehicle: 'RJ 14 AB 1122',
      lrNumber: 'LR # 894673',
      againstSO: 'SO-00637',
      items: [
        {srNo: '1', name: 'A101 2 mm Sheet', quantity: '80 pcs'},
        {srNo: '2', name: 'B2307 Packing Set', quantity: '10 pcs'},
      ],
      totalPackages: '4 cartons',
      totalQuantity: '90 Pcs',
      narration: '',
    },
  };

  const getNoteTitle = () => {
    switch (noteType) {
      case 'credit':
        return 'Credit Note';
      case 'debit':
        return 'Debit Note';
      case 'delivery':
        return 'Delivery Note';
      default:
        return 'Note';
    }
  };

  const getButtonText = () => {
    switch (noteType) {
      case 'credit':
        return 'Share';
      case 'debit':
        return 'Share';
      case 'delivery':
        return 'Share';
      default:
        return 'Share';
    }
  };

  return (
    <View style={VoucherDisplayStyles.mainContainer}>
      <Header
        title={getNoteTitle()}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView
        style={VoucherDisplayStyles.container}
        showsVerticalScrollIndicator={false}>
        <View style={VoucherDisplayStyles.card}>
          <CommonNote data={noteData[noteType]} noteType={noteType} />
        </View>
      </ScrollView>

      {/* Spacer between card and button */}
      <View style={VoucherDisplayStyles.bottomSpacer} />

      <CustomBottomButton buttonText={getButtonText()} />
    </View>
  );
};

const styles = StyleSheet.create({
  noteContainer: {
    backgroundColor: '#FFFFFF',
  },
  // All other styles moved to VoucherDisplayStyles.js
});

export default Notes;
