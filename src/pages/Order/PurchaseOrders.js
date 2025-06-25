import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import PurchaseOrderInfo from '../../components/orders/PurchaseOrderInfo';
import AddOrderSection from '../../components/orders/AddOrders';
import BottomArea from '../../components/common/BottomArea';

const PurchaseOrders = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Purchase Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        // rightIcon={'user-plus'}
        // onRightPress={''}
      />
      <ScrollView style={styles.container}>
        <PurchaseOrderInfo />
        <AddOrderSection
          stockHeading="Item/Services"
          stockButtonText="Add Product ＋"
        />
        <Summary showPaymentDropdown={true} />
        <BottomArea
          buttonText="Submit Invoice"
          showSecondButton={false}
          onPress={() => console.log('Submitted only')}
        />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 3,
  },
});

export default PurchaseOrders;
