import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const InvoiceComponent = () => {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={styles.fromText}>From</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
          <View style={styles.salesOrderContainer}>
            <Text style={styles.salesOrder}>SALES ORDER</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.avatarcontainer}></View>
          <View style={styles.fromSection}>
            <Text style={styles.name}>John Doe</Text>
            <Text style={styles.address}>1234 Elm Street</Text>
            <Text style={styles.address}>Apt. 567</Text>
            <Text style={styles.address}>Springfield, IL 62704</Text>
            <Text style={[styles.address, {marginBottom: 10}]}>
              United States
            </Text>
          </View>
          <View style={styles.orderDetails}>
            <Text style={styles.orderNumber}>ORD-#0111</Text>
            <Text style={styles.invoiceDetail}>
              Invoice date:   <Text style={styles.boldText}>24/11/2024</Text>
            </Text>
            <Text style={styles.invoiceDetail}>
              Terms:   <Text style={styles.boldText}>Net-123</Text>
            </Text>
            <Text style={styles.invoiceDetail}>
              Due date:   <Text style={styles.boldText}>28/11/2024</Text>
            </Text>
          </View>
        </View>
        <View style={styles.billToContainer}>
          <Text style={{fontWeight: 'bold', fontSize: 14}}>Bill to</Text>
          <Text style={[styles.name, {marginLeft: 10, marginTop: 3}]}>
            Samsung Electronics Company Limited
          </Text>
        </View>

        <View style={{marginLeft: 15}}>
          <View style={styles.fromSection}>
            <Text style={styles.address}>1234 Elm Street</Text>
            <Text style={styles.address}>Apt. 567</Text>
            <Text style={styles.address}>Springfield, IL 62704</Text>
            <Text style={styles.address}>United States</Text>
          </View>
        </View>
      </View>

      <View style={styles.statuscontainer}>
        <Text style={styles.statuslabel}>Status</Text>
        <View style={styles.statusbadge}>
          <View style={styles.statusdot} />
          <Text style={styles.statusbadgeText}>Paid</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
  },
  section: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fromText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  salesOrderContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  salesOrder: {
    color: '#16C47F',
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
  },
  avatarcontainer: {
    marginLeft: 15,
  },
  billToContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#8a63d2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginLeft: 10,
  },
  avatarText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  fromSection: {
    flex: 1,
  },
  name: {
    fontSize: 12,
    marginBottom: 3,
    marginLeft: 30,
    color: '#8F939E',
  },
  address: {
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 2,
    marginLeft: 30,
  },
  orderDetails: {
    alignItems: 'flex-end',
  },
  orderNumber: {
    fontSize: 12,
    color: '#8F939E',
  },
  invoiceDetail: {
    fontSize: 12,
    color: '#8F939E',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#494D58',
  },
  statuscontainer: {
    alignItems: 'flex-start',
  },
  statuslabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3d3d3d',
    marginBottom: 8,
    marginTop: 10,
  },
  statusbadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6FCF3',
    borderWidth: 1,
    borderColor: '#00A661',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusdot: {
    width: 8,
    height: 8,
    borderRadius: 6,
    backgroundColor: '#16C47F',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#00A661',
  },
  statusbadgeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16C47F',
  },
});

export default InvoiceComponent;
