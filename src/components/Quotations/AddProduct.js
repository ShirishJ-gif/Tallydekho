
import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import AddProductModal from '../Sales-purchaseInvoice/ProductModal';

const AddProductSection = ({stockButtonText = 'Add Quote Items ＋'}) => {
  const [showProductModal, setShowProductModal] = useState(false);
  const [stocks, setStocks] = useState([]);
  // const [pendingProductAdd, setPendingProductAdd] = useState(false);

  const handleProductModalClose = () => {
    setShowProductModal(false);
    // if (pendingProductAdd) {
    //   handleAddStock();
    //   setPendingProductAdd(false);
    // }
  };

  const handleProductSave = productData => {
    setStocks(prev => [...prev, productData]);
  };

  // const calculateSubtotal = () => {
  //   return stocks.reduce((total, item) => {
  //     const qty = parseFloat(item.qty) || 0;
  //     const unitPrice = parseFloat(item.unitPrice) || 0;
  //     const tax = parseFloat(item.tax) || 0;

  //     const baseAmount = qty * unitPrice;

  //     let discountAmount = 0;
  //     if (
  //       typeof item.discount === 'string' &&
  //       item.discount.trim().endsWith('%')
  //     ) {
  //       const discountPercent = parseFloat(item.discount) || 0;
  //       discountAmount = (discountPercent / 100) * baseAmount;
  //     } else {
  //       discountAmount = parseFloat(item.discount) || 0;
  //     }

  //     const subtotal = baseAmount - discountAmount + tax;
  //     console.log({
  //       qty,
  //       unitPrice,
  //       baseAmount,
  //       itemDiscount: item.discount,
  //       discountAmount,
  //       tax,
  //       subtotal,
  //     });
      

  //     return total + subtotal;
  //   }, 0);
  // };
  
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
    <View style={styles.cardContainer}>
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
              <Icon name="home" size={18} color="#6F7C97" style={styles.icon} />
              <Text style={styles.boldText}>
                {item.logisticsCenter?.split(' ')[0] + '...'}
              </Text>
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
          // setPendingProductAdd(true);
          setShowProductModal(true);
        }}>
        <Text style={styles.cardText}>{stockButtonText}</Text>
      </TouchableOpacity>

      <AddProductModal
        visible={showProductModal}
        onClose={handleProductModalClose}
        showBarcodeAbove={false}
        showBarcodeBelow={false}
        header="Add Quote Items"
        onSave={handleProductSave}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 10,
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
    margin: 8,
    marginLeft: 20,
    paddingVertical: 6,
  },
  textWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  verticalDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#ccc',
    marginHorizontal: 8,
  },
  boldText: {
    fontWeight: '600',
    fontSize: 12,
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
    padding: 10,
    backgroundColor: '#F7F9FC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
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
});

export default AddProductSection;
