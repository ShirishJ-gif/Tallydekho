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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <PurchaseOrderInfo />
        <AddOrderSection
          stockHeading="Item/Services"
          stockButtonText="Add Product ＋"
          showBarcodeAbove={false}
          showBarcodeBelow={false}
          label1="Receiving Warehouse"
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
  scrollContent: {
    padding: 8,
    paddingBottom: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default PurchaseOrders;
