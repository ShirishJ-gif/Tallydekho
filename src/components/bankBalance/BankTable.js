import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import Colors from '../../utils/Colors';

const BankTable = () => {
  return (
    <ScrollView style={styles.table}>
      {/* Table Header */}
      <View style={styles.tableRowHeader}>
        <Text style={[styles.tableHeaderText, styles.shrink]}>#</Text>
        <Text style={styles.tableHeaderText}>Date</Text>
        <Text style={styles.tableHeaderText}>Desc</Text>
        <Text style={styles.tableHeaderText}>Credit</Text>
        <Text style={styles.tableHeaderText}>Debit</Text>
        <Text style={styles.tableHeaderText}>Balance</Text>
      </View>

      {/* Table Rows */}
      {[1, 2, 3, 4].map((item, index) => (
        <React.Fragment key={index}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableText, styles.shrink]}>{item}</Text>
            <Text style={styles.tableText}>11/1/2025</Text>
            <Text style={styles.tableText}>Payment C</Text>
            <Text style={styles.tableText}>₹12,00000.00</Text>
            <Text style={styles.tableText}>₹12,000</Text>
            <Text style={styles.tableText}>₹12,00000.00</Text>
          </View>
          {/* Divider */}
          <View style={styles.divider} />
        </React.Fragment>
      ))}

      {/* Invoice Summary */}
      <View style={styles.container}>
        <View style={styles.row}>
          <Text style={styles.grayText}>Sub total</Text>
          <Text style={styles.boldText}>₹96,000</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.grayText}>Discount</Text>
          <Text style={styles.boldText}>40%</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.grayText}>Tax</Text>
          <Text style={styles.boldText}>GST | 10.15%</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.grayText}>Logistics</Text>
          <Text style={styles.boldText}>₹96,000</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.grayText}>Validity period</Text>
          <Text style={styles.boldText}>30 days</Text>
        </View>
      </View>
    </ScrollView>
  );
};

// Updated Styles
const styles = StyleSheet.create({
  table: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 16,
  },
  tableRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: 8,
    backgroundColor: Colors.border,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  tableHeaderText: {
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
  },
  shrink: {
    flex: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  tableText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11,
    color: '#494D58',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    width: '100%',
  },
  container: {
    padding: 10,
    backgroundColor: Colors.border,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    overflow: 'hidden',
  },
  boldText: {
    fontWeight: '600',
    fontSize: 12,
    marginRight: 8,
  },
  grayText: {
    marginLeft: 8,
    color: '#7C7C7C',
    fontSize: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
});

export default BankTable;
