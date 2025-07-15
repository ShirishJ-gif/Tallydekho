import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Header from '../common/Header';
import Colors from '../../utils/Colors';

const StockMovement = () => {
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Stock Movement"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <View
        style={{bottomborderWidth: 1, borderColor: 'red', marginTop: 1}}></View>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Stock Movement Details */}
        <View style={styles.borderedCard}>
          <View style={styles.headerRow}>
            <Text style={styles.cardTitle}>Stock Movement</Text>
            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>● Paid</Text>
            </View>
          </View>
          <View style={styles.innercontainer}>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>From date</Text>
              <Text style={styles.value}>01/02/2025</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>To date</Text>
              <Text style={styles.value}>30/02/2025</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Branch</Text>
              <Text style={styles.value}>Canada</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Warehouse</Text>
              <Text style={styles.value}>A Warehouse</Text>
            </View>
          </View>
        </View>

        {/* Product Movement Report */}
        <View style={styles.borderedCardGreen}>
          <View
            style={{
              backgroundColor: '#07624C',
              borderTopEndRadius: 12,
              borderTopStartRadius: 12,
              padding: 4,
            }}>
            <Text style={styles.sectionTitle}>Product Movement Report</Text>
          </View>
          <View style={styles.rowBetweennew}>
            <Text style={styles.label}>Item name</Text>
            <Text style={styles.valuenew}>JBL Bluetooth Speaker</Text>
          </View>
          <View style={styles.evenrow}>
            <View style={styles.rowBetweennew}>
              <Text style={styles.label}>SKU/Code</Text>
              <Text style={styles.valuenew}>PRD-1002-ABC</Text>
            </View>
          </View>
          <View style={styles.rowBetweennew}>
            <Text style={styles.label}>Current stock</Text>
            <Text style={styles.valuenew}>13 units</Text>
          </View>
          <View style={styles.evenrow}>
            <View style={styles.rowBetweennew}>
              <Text style={styles.label}>Reorder level</Text>
              <View style={styles.lowStockRow}>
                <View style={styles.lowStockBadge}>
                  <Text style={styles.lowStockIcon}>⚠️</Text>
                  <Text style={styles.lowStockText}>Low stock</Text>
                </View>
                <Text style={styles.valuenew}> | 20 units</Text>
              </View>
            </View>
          </View>
          <View style={styles.rowBetweennew}>
            <Text style={styles.label}>Warehouse</Text>
            <Text style={styles.valuenew}>A Warehouse</Text>
          </View>
          <View style={styles.evenrow}>
            <View style={styles.rowBetweennew}>
              <Text style={styles.label}>Suggested reorder Qty.</Text>
              <Text style={styles.valuenew}>20</Text>
            </View>
          </View>
        </View>

        {/* Reason */}
        <Text style={styles.sectionTitlenew}>Reason</Text>
        <View style={styles.card}>
          <Text style={styles.reasonText}>
            Sold goods to ABC Enterprises as per Invoice No. 12345 dated
            01/02/2025, including 50 units of product XYZ at the agreed price,
            with applicable taxes and discounts applied. Payment terms as per
            contract.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomcontainer}>
        <TouchableOpacity style={styles.shareButton}>
          <Feather name="refresh-ccw" size={20} color="#6B7280" />
          <Text style={styles.shareText}>Restock</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  bottomcontainer: {
    padding: 16,
    backgroundColor: Colors.white,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F9FC',
    paddingVertical: 12,
    borderRadius: 8,
  },
  shareText: {
    color: Colors.secondaryText,
    fontSize: 16,
    marginLeft: 6,
  },
  card: {
    backgroundColor: '#F4F5FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderColor: '#F0EFF4',
    borderWidth: 1,
  },
  borderedCard: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  lowStockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCEFEE', // light yellow background
    borderColor: '#F56359', // orange border
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 6,
    marginRight: 6,
  },
  lowStockIcon: {
    marginRight: 4,
    fontSize: 14,
  },
  lowStockText: {
    fontSize: 14,
    color: '#FFA000', // same orange for consistency
  },

  borderedCardGreen: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  headerRow: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  evenrow: {
    backgroundColor: '#F4F5FA',
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  paidBadge: {
    backgroundColor: '#E6F9F1',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#16C47F',
  },
  paidText: {
    color: 'green',
    fontSize: 12,
    fontWeight: '600',
  },
  innercontainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 10,
    borderRadius: 12,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 8,
  },
  sectionTitlenew: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#494D58',
    marginBottom: 12,
  },
  label: {
    color: '#8F939E',
    fontSize: 13,
  },
  value: {
    color: '#494D58',
    fontSize: 14,
    fontWeight: '500',
  },
  valuenew: {
    color: '#494D58',
    fontSize: 14,
    fontWeight: '400',
    marginRight: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  rowBetweennew: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 12,
    marginLeft: 8,
  },
  lowStockRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lowStockIcon: {
    fontSize: 16,
    color: '#DC2626',
  },
  lowStockText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  reasonText: {
    color: '#8F939E',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default StockMovement;
