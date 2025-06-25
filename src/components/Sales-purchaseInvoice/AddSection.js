import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Colors from '../../utils/Colors';
import AddProductModal from './ProductModal';
import AddLogisticModal from './LogisticModal';
import Icon from 'react-native-vector-icons/Ionicons';

const AddSection = ({
  stockHeading = 'Stocks/Product',
  logisticsHeading = 'Logistics/Shipping',
  stockButtonText = 'Add Stock ＋',
  logisticsButtonText = 'Add Logistics ＋',
}) => {
  const [showProductModal, setShowProductModal] = useState(false);
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [stocks, setStocks] = useState([]);
  const [logistics, setLogistics] = useState([]);
  const [pendingProductAdd, setPendingProductAdd] = useState(false);
  const [pendingLogisticsAdd, setPendingLogisticsAdd] = useState(false);

  const handleAddStock = () => {
    const newStock = {
      productName: 'Product#1',
      logisticsCenter: 'Deltamas Logistics Center',
      qty: '199KG',
      discount: '20%',
      tax: '500',
      unitPrice: '200',
    };
    setStocks(prev => [...prev, newStock]);
  };

 

  const handleProductModalClose = () => {
    setShowProductModal(false);
  };

  const handleLogisticsModalClose = () => {
    setShowVendorModal(false);
  };

  const handleLogisticsSave = logisticsData => {
    setLogistics(prev => [...prev, logisticsData]);
  };

  const handleProductSave = productData => {
    setStocks(prev => [...prev, productData]);
  };

  const calculateSubtotal = () => {
    return stocks.reduce((total, item) => {
      const qty = parseFloat(item.qty) || 0;
      const unitPrice = parseFloat(item.unitPrice) || 0;
      const tax = parseFloat(item.tax) || 0;

      const baseAmount = qty * unitPrice;

      let discountAmount = 0;
      const discountStr = (item.discount ?? '').toString().trim();

      // Treat both "10%" and "10" as percentage by default
      const discountPercent = parseFloat(discountStr) || 0;
      if (discountStr.endsWith('%') || discountStr !== '') {
        discountAmount = (discountPercent / 100) * baseAmount;
      } else {
        discountAmount = 0; // fallback if blank
      }

      const subtotal = baseAmount - discountAmount + tax;

      console.log({
        qty,
        unitPrice,
        baseAmount,
        itemDiscount: item.discount,
        discountAmount,
        tax,
        subtotal,
      });

      return total + subtotal;
    }, 0);
  };

  return (
    <View style={styles.container}>
      {/* Stocks Section */}
      <View style={styles.cardContainer}>
        <Text style={styles.heading}>{stockHeading}</Text>

        {stocks.map((item, index) => (
          <View key={index} style={styles.stockCard}>
            <View style={styles.row}>
              <View style={styles.textWithIcon}>
                <Icon
                  name="person"
                  size={18}
                  color="#6F7C97"
                  style={styles.icon}
                />
                <Text style={styles.boldText}>{item.productName}</Text>
              </View>
              <View style={styles.verticalDivider} />
              <View style={styles.textWithIcon}>
                <Icon
                  name="home"
                  size={18}
                  color="#6F7C97"
                  style={styles.icon}
                />
                <Text style={styles.boldText}>{item.logisticsCenter}</Text>
              </View>
            </View>
            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Qty</Text>
                <Text style={styles.valueText}>{item.qty}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Discounts</Text>
                <Text style={styles.valueText}>{item.discount}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Tax</Text>
                <Text style={styles.valueText}>{item.tax}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Unit Price</Text>
                <Text style={styles.valueText}>{item.unitPrice}</Text>
              </View>
            </View>
          </View>
        ))}

        {stocks.length > 0 && (
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalText}>Subtotal</Text>
            <Text style={styles.amountText}>
              ₹{calculateSubtotal().toLocaleString()}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.innerCard}
          onPress={() => {
            setPendingProductAdd(true);
            setShowProductModal(true);
          }}>
          <Text style={styles.cardText}>{stockButtonText}</Text>
        </TouchableOpacity>
      </View>

      {/* Logistics Section */}
      <View style={[styles.cardContainer, {marginTop: 16}]}>
        <Text style={styles.heading}>{logisticsHeading}</Text>

        {logistics.map((item, index) => (
          <View key={index} style={styles.logisticsCard}>
            <View style={{flexDirection: 'row', margin: 8, marginLeft: 20}}>
              <Icon name="home" size={18} color="#6F7C97" style={styles.icon} />
              <Text style={styles.boldText}>{item.logisticsCenter}</Text>
            </View>

            <View style={styles.logisticsRow}>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Amount</Text>
                <Text style={styles.valueText}>{item.amount}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Tracking No</Text>
                <Text style={styles.valueText}>{item.trackingNo}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.labelText}>Tax on Logistics</Text>
                <Text style={styles.valueText}>{item.taxRate}</Text>
              </View>
            </View>

            <View style={{paddingTop: 4, paddingLeft: 0}}>
              <Text style={styles.remarks}>Remarks: {item.remarks}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.innerCard}
          onPress={() => {
            setPendingLogisticsAdd(true);
            setShowVendorModal(true);
          }}>
          <Text style={styles.cardText}>{logisticsButtonText}</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <AddProductModal
        visible={showProductModal}
        onClose={handleProductModalClose}
        showBarcodeBelow={true}
        showBarcodeAbove={false}
        onSave={handleProductSave}
      />
      <AddLogisticModal
        visible={showVendorModal}
        onClose={handleLogisticsModalClose}
        onSave={handleLogisticsSave}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 12,
  },
  stockCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    margin: 8,
    marginLeft: 20,
    paddingVertical: 6,
  },
  textWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 12,
  },
  verticalDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
    marginHorizontal: 8,
  },
  boldText: {
    fontWeight: '600',
    fontSize: 14,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  detailItem: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  labelText: {
    fontSize: 14,
    color: '#8F939E',
    fontWeight: '400',
    marginBottom: 4,
  },
  valueText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#494D58',
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    backgroundColor: '#F7F9FC',
    marginBottom: 8,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  subtotalText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
  },
  amountText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#16C47F',
  },
  innerCard: {
    backgroundColor: '#f4f6fa',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
  },
  logisticsCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  logisticsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  detailItem: {
    flex: 1,
    alignItems: 'flex-start',
  },
  logText: {
    fontSize: 13,
    textAlign: 'center',
    width: '33%',
  },
  remarks: {
    marginTop: 4,
    fontSize: 13,
    color: '#8F939E',
    marginLeft: 12,
    paddingBottom: 20,
  },
});

export default AddSection;
