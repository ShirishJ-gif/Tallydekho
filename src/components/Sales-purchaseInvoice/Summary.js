import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';

const Summary = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>
      {/* Summary Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Summary</Text>
      </View>

      <View
        style={[
          styles.totalAmountContainer,
          {borderBottomWidth: expanded ? 1 : 0}, // Apply border when expanded
        ]}>
        <View style={styles.leftSection}>
          <Text style={styles.textGray}>Total amount</Text>
          <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <Feather
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color="#8A8A8E"
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.rightSection}>
          <MaterialIcons name="refresh" size={16} color="#8A8A8E" />
          <Text style={styles.amountText}>₹125,000</Text>
        </View>
      </View>

      {/* Expanded Details */}
      {expanded && (
        <View style={styles.detailsContainer}>
          <View style={styles.innerContainer}>
            <View style={styles.row}>
              <Text style={styles.textGray}>Taxes</Text>
              <Text style={styles.amount}>₹5,000</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.textGray}>Discount</Text>
              <Text style={styles.amount}>₹5,000</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.textGray}>Logistics</Text>
              <Text style={styles.amount}>₹5,000</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderColor: Colors.border,
  },
  headerContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  totalAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderColor: Colors.border,
    marginVertical: 3, // gap between top and bottom
  },
  innerContainer: {
    backgroundColor: '#F7F9FC',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowIcon: {
    marginLeft: 6,
  },
  textGray: {
    color: '#8A8A8E',
    fontSize: 14,
  },
  amountText: {
    color: '#16C47F',
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 5,
  },
  detailsContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    padding: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  amount: {
    color: Colors.black,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Summary;
