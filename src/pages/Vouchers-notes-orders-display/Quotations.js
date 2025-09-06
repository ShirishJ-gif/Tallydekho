import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, TextInput} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

// Common Summary Component (same as Invoices)
const CommonSummary = ({data, isSales}) => {
  return (
    <View style={styles.summarySection}>
      {/* Discount */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Discount</Text>
        <Text style={styles.summaryValue}>
          {data.discount} <Text style={styles.divider}>|</Text>{' '}
          {data.discountAmount}
        </Text>
      </View>

      {/* Shipping */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Logistic - Shipping Charges</Text>
        <Text style={styles.summaryValue}>{data.shipping}</Text>
      </View>

      {/* Taxes */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Taxes</Text>
        <Text style={styles.summaryValue}>
          CGST 9% <Text style={styles.divider}>|</Text> {data.cgst}
        </Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}></Text>
        <Text style={styles.summaryValue}>
          SGST 9% <Text style={styles.divider}>|</Text> {data.sgst}
        </Text>
      </View>

      <View
        style={{
          padding: 10,
          backgroundColor: '#fff',
          borderRadius: 12,
        }}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Sub-Total</Text>
          <Text style={styles.summaryValue}>{data.subTotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>GST</Text>
          <Text style={styles.summaryValue}>{data.gst}</Text>
        </View>
        <View style={[styles.summaryRow, styles.grandTotalRow]}>
          <Text style={styles.grandTotalLabel}>Grand Total</Text>
          <Text style={styles.summaryValue}>{data.grandTotal}</Text>
        </View>
      </View>
    </View>
  );
};

// Common Quotation Details Component
const CommonQuotationDetails = ({data}) => {
  return (
    <>
      {/* Customer Details */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Customer</Text>
        <Text style={styles.detailValueNoBg}>{data.customer}</Text>
      </View>

      {/* Date */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Date</Text>
        <Text style={styles.detailValueNoBg}>{data.date}</Text>
      </View>

      {/* Valid Till */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Valid Till</Text>
        <Text style={styles.detailValueNoBg}>{data.validTill}</Text>
      </View>

      {/* Table Section */}
      <View
        style={{
          borderWidth: 1,
          borderColor: Colors.border,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          marginTop: 10,
        }}>
        <View style={styles.tableHeader}>
          <Text style={styles.headerCellId}>#</Text>
          <Text style={styles.headerCellItem}>ITEM</Text>
          <Text style={styles.headerCellQty}>QTY</Text>
          <Text style={styles.headerCellPrice}>PRICE</Text>
        </View>

        {/* Table Rows */}
        {data.items.map((item, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.cellId}>{item.srNo}</Text>
            <Text style={styles.cellItem}>{item.name}</Text>
            <Text style={styles.cellQty}>{item.quantity}</Text>
            <Text style={styles.cellPrice}>{item.price}</Text>
          </View>
        ))}

        {/* Common Summary Component */}
        <CommonSummary data={data} />
      </View>

      {/* Narration Section */}
      <View style={styles.narrationSection}>
        <Text style={styles.narrationLabel}>Narration</Text>
        <TextInput
          style={styles.narrationInput}
          placeholder="-"
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={3}
          defaultValue={data.narration}
        />
      </View>
    </>
  );
};

const Quotations = ({route, navigation}) => {
  // Mock quotation data
  const quotationData = {
    voucherNumber: 'QT-00218',
    gstin: '27AACD1234F1Z5',
    customer: 'PQR Exports',
    date: '11 Jul 2025',
    validTill: '22 Jul 2025',
    items: [
      {
        srNo: '1',
        name: 'A101',
        quantity: '50 pcs X 700',
        price: '₹35,000',
      },
      {
        srNo: '2',
        name: 'B204',
        quantity: '10 pcs X 550',
        price: '₹35,000',
      },
    ],
    discount: '5%',
    discountAmount: '₹218,900',
    shipping: '₹123,900',
    cgst: '₹228,900',
    sgst: '₹228,900',
    subTotal: '₹457,600',
    gst: '₹456,700',
    grandTotal: '₹5,456,700',
    narration: '',
  };

  return (
    <>
      <View style={styles.mainContainer}>
        <Header
          title="Quotation"
          leftIcon="chevron-left"
          onLeftPress={() => navigation.goBack()}
        />

        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            {/* Voucher Number and GSTIN - with background */}
            <View style={styles.topRow}>
              <View style={styles.fieldContainerWithBg}>
                <Text style={styles.fieldLabel}>Voucher Number</Text>
                <Text style={styles.fieldValue}>
                  {quotationData.voucherNumber}
                </Text>
              </View>
              <View style={styles.fieldContainerWithBg}>
                <Text style={styles.fieldLabel}>GSTIN</Text>
                <Text style={styles.fieldValue}>{quotationData.gstin}</Text>
              </View>
            </View>

            {/* Quotation Details */}
            <CommonQuotationDetails data={quotationData} />
          </View>
        </ScrollView>

        {/* Spacer between card and button */}
        <View style={styles.bottomSpacer} />

        {/* Action Buttons */}
        <CustomBottomButton
          buttonText="Share"
          secondButtonText="Convert Order"
          showSecondButton
          secondButtonColor="#F7F9FC"
        />
      </View>
    </>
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
  topRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  fieldContainerWithBg: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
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
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    flex: 1,
  },
  detailValueNoBg: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111',
    flex: 2,
    textAlign: 'right',
    marginRight: 10,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 12,
    paddingTop: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: '#F8F9FA',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  // Individual column flex values
  headerCellId: {
    flex: 0.3, // Smaller width for # column
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  headerCellItem: {
    flex: 1.5, // Larger width for ITEM column
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  headerCellQty: {
    flex: 1.5, // Medium width for QTY column
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  headerCellPrice: {
    flex: 0.8, // Medium width for PRICE column
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  // Individual cell flex values matching header
  cellId: {
    flex: 0.3, // Smaller width for # column
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  cellItem: {
    flex: 1.5, // Larger width for ITEM column
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  cellQty: {
    flex: 1.5, // Medium width for QTY column
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  cellPrice: {
    flex: 0.8, // Medium width for PRICE column
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  summarySection: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111827',
  },
  divider: {
    color: '#8F939E',
    marginHorizontal: 8,
    fontWeight: '400',
  },
  grandTotalRow: {},
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
  },
  narrationSection: {
    paddingTop: 8,
  },
  narrationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  narrationInput: {
    fontSize: 14,
    color: '#111827',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    minHeight: 60,
    textAlignVertical: 'top',
    backgroundColor: '#FFFFFF',
  },
  bottomSpacer: {
    height: 20,
  },
});

export default Quotations;
