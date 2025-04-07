import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

const Table = () => {
  return (
      <ScrollView style={styles.table}>
        {/* Table Header */}
        <View style={styles.tableRowHeader}>
          <Text style={[styles.tableHeaderText, styles.shrink]}>#</Text>
          <Text style={styles.tableHeaderText}>Product/s...</Text>
          <Text style={styles.tableHeaderText}>Qty.</Text>
          <Text style={styles.tableHeaderText}>Taxes</Text>
          <Text style={styles.tableHeaderText}>Total</Text>
        </View>

        {/* Table Rows */}
        {[1, 2, 3, 4].map((item, index) => (
          <React.Fragment key={index}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableText, styles.shrink]}>{item}</Text>
              <Text style={styles.tableText}>Services#1</Text>
              <Text style={styles.tableText}>1</Text>
              <Text style={styles.tableText}>₹12,000</Text>
              <Text style={styles.tableText}>₹12,000</Text>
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
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 16,
  },
  tableRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
    paddingVertical: 8,
    backgroundColor: '#F0EFF4',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  tableHeaderText: {
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    color: '#494D58',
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
    fontSize: 12,
    color: '#494D58',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0EFF4',
    width: '100%',
  },
  container: {
    padding: 10,
    backgroundColor: '#F0EFF4',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    overflow: 'hidden',
  },
  boldText: {
    fontWeight: '600',
    fontSize: 12,
    marginRight: 8,
    color: '#494D58',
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

export default Table;
