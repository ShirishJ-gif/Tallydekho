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

// Common Order Details Component
const CommonOrderDetails = ({data, isSales}) => {
  return (
    <>
      {/* Customer/Supplier Details */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>
          {isSales ? 'Customer' : 'Supplier'}
        </Text>
        <Text style={styles.detailValueNoBg}>{data.customer}</Text>
      </View>

      {/* Date */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Date</Text>
        <Text style={styles.detailValueNoBg}>{data.date}</Text>
      </View>

      {/* Delivery/Expected */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>
          {isSales ? 'Delivery' : 'Expected'}
        </Text>
        <Text style={styles.detailValueNoBg}>{data.deliveryDate}</Text>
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
        <CommonSummary data={data} isSales={isSales} />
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

const Orders = ({route, navigation}) => {
  const [orderType, setOrderType] = useState('sales');

  useEffect(() => {
    if (route.params?.type) {
      setOrderType(route.params.type);
    }
  }, [route.params]);

  // Mock order data for each type
  const orderData = {
    sales: {
      voucherNumber: 'SO-00637',
      gstin: '27AACD1234F1Z5',
      customer: 'PQR Exports',
      date: '05 Jul 2025',
      deliveryDate: '20 Jul 2025',
      items: [
        {
          srNo: '1',
          name: 'A101',
          quantity: '80/120 pcs x 700',
          price: '₹560,000',
        },
        {
          srNo: '2',
          name: 'B204',
          quantity: '10/10 pcs x 550',
          price: '₹550,000',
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
    },
    purchase: {
      voucherNumber: 'PO-00821',
      gstin: '27AACD1234F1Z5',
      customer: 'Axis Steel',
      date: '01 Jul 2025',
      deliveryDate: '15 Jul 2025',
      items: [
        {
          srNo: '1',
          name: 'HR-Sheet 2...',
          quantity: '150 kg x 650',
          price: '₹97,500',
        },
        {
          srNo: '2',
          name: 'Packing Lot',
          quantity: '1 lot x 8,000',
          price: '₹8,000',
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
    },
  };

  const getOrderTitle = () => {
    switch (orderType) {
      case 'sales':
        return 'Sales Order';
      case 'purchase':
        return 'Purchase Order';
      default:
        return 'Order';
    }
  };

  const getButtonText = () => {
    switch (orderType) {
      case 'sales':
        return 'Convert Invoice';
      case 'purchase':
        return 'Convert Invoice';
      default:
        return 'Convert Invoice';
    }
  };

  return (
    <>
      <View style={styles.mainContainer}>
        <Header
          title={getOrderTitle()}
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
                  {orderData[orderType].voucherNumber}
                </Text>
              </View>
              <View style={styles.fieldContainerWithBg}>
                <Text style={styles.fieldLabel}>GSTIN</Text>
                <Text style={styles.fieldValue}>
                  {orderData[orderType].gstin}
                </Text>
              </View>
            </View>

            {/* Order Details */}
            <CommonOrderDetails
              data={orderData[orderType]}
              isSales={orderType === 'sales'}
            />
          </View>
        </ScrollView>

        {/* Spacer between card and button */}
        <View style={styles.bottomSpacer} />

        {/* Action Buttons */}
        <CustomBottomButton
          buttonText="Share"
          secondButtonText={getButtonText()}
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
  fieldContainerWhite: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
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
    minHeight: 60,
    textAlignVertical: 'top',
    backgroundColor: '#FFFFFF',
  },
  bottomSpacer: {
    height: 20,
  },
});

export default Orders;
