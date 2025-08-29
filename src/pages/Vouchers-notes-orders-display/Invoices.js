import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, TextInput} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const Invoices = ({route, navigation}) => {
  const [invoiceType, setInvoiceType] = useState('sales');

  useEffect(() => {
    if (route.params?.type) {
      setInvoiceType(route.params.type);
    }
  }, [route.params]);

  // Mock voucher data - in real app this would come from route params or API
  const salesVoucherData = {
    invoiceNumber: 'SI-30975',
    gstin: '27AACD1234F1Z5',
    customer: 'ABC Traders',
    shipTo: '52, MIDC, Nashik 422010',
    date: '10 Jul 2025',
    dueDate: '26 Jul 2025',
    items: [
      {id: 1, item: 'A101', qty: '50 pcs X 700', price: '₹35,000'},
      {id: 2, item: 'B204', qty: '10 pcs X 550', price: '₹35,000'},
    ],
    discount: '15%',
    discountAmount: '₹218,900',
    shippingCharges: '₹123,900',
    cgst: '₹228,900',
    sgst: '₹228,900',
    subTotal: '₹457,600',
    gst: '₹456,700',
    grandTotal: '₹5,456,700',
    narration: '',
  };

  const purchaseVoucherData = {
    invoiceNumber: 'PINV-20512',
    gstin: '27AACD1234F1Z5',
    supplier: 'Axis Steel',
    poNumber: 'PO-00821',
    date: '10 Jul 2025',
    items: [
      {id: 1, item: 'HR-Sheet 2 mm', qty: '150 kg x 650', price: '₹97,000'},
      {id: 2, item: 'Packing Lot', qty: '1 lot x 8 000', price: '₹8,000'},
    ],
    discount: '15%',
    discountAmount: '₹218,900',
    shippingCharges: '₹123,900',
    cgst: '₹228,900',
    sgst: '₹228,900',
    subTotal: '₹457,600',
    gst: '₹456,700',
    grandTotal: '₹5,456,700',
    narration: '',
  };

  // Common Summary Component
  const CommonSummary = ({data}) => {
    return (
      <View style={styles.summarySection}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Discount</Text>
          <Text style={styles.summaryValue}>
            {data.discount} <Text style={styles.divider}>|</Text>{' '}
            {data.discountAmount}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Logistic - Shipping Charges</Text>
          <Text style={styles.summaryValue}>{data.shippingCharges}</Text>
        </View>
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

  // Common Invoice Details Component
  const CommonInvoiceDetails = ({data, isSales = false}) => {
    return (
      <>
        {/* Customer/Supplier Details */}
        {isSales ? (
          <>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Customer</Text>
              <Text style={styles.detailValueNoBg}>{data.customer}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Ship to</Text>
              <Text style={styles.detailValueNoBg}>{data.shipTo}</Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Supplier</Text>
              <Text style={styles.detailValueNoBg}>{data.supplier}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>PO Number</Text>
              <Text style={styles.detailValueNoBg}>{data.poNumber}</Text>
            </View>
          </>
        )}

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date</Text>
          <Text style={styles.detailValueNoBg}>{data.date}</Text>
        </View>

        {isSales && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Due Date</Text>
            <Text style={styles.detailValueNoBg}>{data.dueDate}</Text>
          </View>
        )}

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
            <View key={item.id} style={styles.tableRow}>
              <Text style={styles.cellId}>{item.id}</Text>
              <Text style={styles.cellItem}>{item.item}</Text>
              <Text style={styles.cellQty}>{item.qty}</Text>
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
            placeholder="Enter narration"
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
            defaultValue={data.narration}
          />
        </View>
      </>
    );
  };

  // Function to render sales voucher screen
  const renderSalesInvoice = () => {
    const data = salesVoucherData;
    return (
      <>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          {/* Complete Invoice Card - Everything in One Card */}
          <View style={styles.card}>
            {/* Invoice Number and GSTIN in same row */}
            <View style={styles.topRow}>
              <View style={styles.topColumn}>
                <View style={styles.topValueContainer}>
                  <Text style={styles.topLabel}>Invoice Number</Text>
                  <Text style={styles.topValue}>{data.invoiceNumber}</Text>
                </View>
              </View>
              <View style={styles.topColumn}>
                <View style={styles.topValueContainer}>
                  <Text style={styles.topLabel}>GSTIN</Text>
                  <Text style={styles.topValue}>{data.gstin}</Text>
                </View>
              </View>
            </View>

            {/* Common Invoice Details Component */}
            <CommonInvoiceDetails data={data} isSales={true} />
          </View>
        </ScrollView>

        {/* Spacer between card and button */}
        <View style={styles.bottomSpacer} />

        <CustomBottomButton buttonText="Share" />
      </>
    );
  };

  // Function to render purchase voucher screen
  const renderPurchaseInvoice = () => {
    const data = purchaseVoucherData;
    return (
      <>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          {/* Invoice Details Card */}
          <View style={styles.card}>
            {/* Invoice Number and Supplier GSTIN in same row */}
            <View style={styles.topRow}>
              <View style={styles.topColumn}>
                <View style={styles.topValueContainer}>
                  <Text style={styles.topLabel}>Invoice Number</Text>
                  <Text style={styles.topValue}>{data.invoiceNumber}</Text>
                </View>
              </View>
              <View style={styles.topColumn}>
                <View style={styles.topValueContainer}>
                  <Text style={styles.topLabel}>Supplier GSTIN</Text>
                  <Text style={styles.topValue}>{data.gstin}</Text>
                </View>
              </View>
            </View>

            {/* Supplier, PO Number, Date in separate rows */}
            <CommonInvoiceDetails data={data} isSales={false} />
          </View>
        </ScrollView>

        {/* Spacer between card and button */}
        <View style={styles.bottomSpacer} />

        <CustomBottomButton
          buttonText="Share"
          secondButtonText="Convert Invoice"
          showSecondButton
          secondButtonColor="#F7F9FC"
        />
      </>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <Header
        title={invoiceType === 'sales' ? 'Sales Invoice' : 'Purchase Invoice'}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />

      {/* Conditional rendering based on voucher type */}
      {invoiceType === 'sales' ? renderSalesInvoice() : renderPurchaseInvoice()}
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
  headerCell: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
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
  cell: {
    flex: 1,
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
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
  summarySection: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  grandTotalRow: {},
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
  },
  narrationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  narrationSection: {
    paddingTop: 8,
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: 12,
  },
  topColumn: {
    flex: 0,
    flexBasis: '50%',
    alignItems: 'center',
  },
  topLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  topValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  topValueContainer: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  bottomSpacer: {
    height: 5, // Creates 20px space between card and button
  },
});

export default Invoices;
