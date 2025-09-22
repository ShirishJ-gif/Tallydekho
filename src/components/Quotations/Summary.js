import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import QuotationStyles from './css/QuotationStyles';
const QuotationsSummary = () => {
  const [expanded, setExpanded] = useState(true);

  return (
    <View style={QuotationStyles.container}>
      {/* Summary Header */}
      <View style={QuotationStyles.headerContainer}>
        <Text style={QuotationStyles.titleBold}>Summary</Text>
      </View>

      <View
        style={[
          QuotationStyles.totalAmountContainer,
          {borderBottomWidth: expanded ? 1 : 1}, // Apply border when expanded
        ]}>
        <View style={QuotationStyles.leftSection}>
          <Text style={QuotationStyles.textGray}>Grand Total</Text>
          <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <Feather
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color="#8A8A8E"
              style={QuotationStyles.arrowIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={QuotationStyles.rightSection}>
          <Feather name="refresh-ccw" size={18} color="#6B7280" />
          <Text style={QuotationStyles.amountText20}>₹125,000</Text>
        </View>
      </View>

      {/* Expanded Details */}
      {expanded && (
        <View style={QuotationStyles.detailsContainer}>
          <View style={QuotationStyles.innerContainer}>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Subtotal</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Discounts</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Product Tax</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Logistic Changes</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Logistics</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
            <View style={QuotationStyles.rowWithBorder}>
              <Text style={QuotationStyles.textGray}>Logistic Tax</Text>
              <Text style={QuotationStyles.amount}>₹5,000</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // All styles moved to QuotationStyles.js
});

export default QuotationsSummary;
