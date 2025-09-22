import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import AddProductModal from '../Sales-purchaseInvoice/ProductModal';
import QuotationStyles from './css/QuotationStyles';

const AddProductSection = ({stockButtonText = 'Add Quote Items ＋'}) => {
  const [showProductModal, setShowProductModal] = useState(false);
  const [stocks, setStocks] = useState([]);

  const handleProductModalClose = () => {
    setShowProductModal(false);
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
    <View style={QuotationStyles.cardContainer}>
      {stocks.map((item, index) => (
        <View key={index} style={QuotationStyles.stockCard}>
          <View style={QuotationStyles.row}>
            <View style={QuotationStyles.textWithIcon}>
              <Icon
                name="person"
                size={18}
                color="#6F7C97"
                style={QuotationStyles.icon}
              />
              <Text style={QuotationStyles.boldText}>{item.productName}</Text>
            </View>
            <View style={QuotationStyles.verticalDivider} />
            <View style={QuotationStyles.textWithIcon}>
              <Icon
                name="home"
                size={18}
                color="#6F7C97"
                style={QuotationStyles.icon}
              />
              <Text style={QuotationStyles.boldText}>
                {item.logisticsCenter?.split(' ')[0] + '...'}
              </Text>
            </View>
          </View>

          <View style={QuotationStyles.detailsRow}>
            <View style={QuotationStyles.detailItem}>
              <Text style={QuotationStyles.labelText}>Qty</Text>
              <Text style={QuotationStyles.valueText}>{item.qty}</Text>
            </View>
            <View style={QuotationStyles.detailItem}>
              <Text style={QuotationStyles.labelText}>Discounts</Text>
              <Text style={QuotationStyles.valueText}>{item.discount}</Text>
            </View>
            <View style={QuotationStyles.detailItem}>
              <Text style={QuotationStyles.labelText}>Tax</Text>
              <Text style={QuotationStyles.valueText}>{item.tax}</Text>
            </View>
            <View style={QuotationStyles.detailItem}>
              <Text style={QuotationStyles.labelText}>Unit Price</Text>
              <Text style={QuotationStyles.valueText}>{item.unitPrice}</Text>
            </View>
          </View>
        </View>
      ))}

      {stocks.length > 0 && (
        <View style={QuotationStyles.subtotalRow}>
          <Text style={QuotationStyles.subtotalText}>Subtotal</Text>
          <Text style={QuotationStyles.amountText}>
            ₹{calculateSubtotal().toLocaleString()}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={QuotationStyles.innerCard}
        onPress={() => {
          // setPendingProductAdd(true);
          setShowProductModal(true);
        }}>
        <Text style={QuotationStyles.cardText}>{stockButtonText}</Text>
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
  // All styles moved to QuotationStyles.js
});

export default AddProductSection;
