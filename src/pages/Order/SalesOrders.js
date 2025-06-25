import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import SalesOrderInfo from '../../components/orders/SalesOrderInfo';
import AddOrderSection from '../../components/orders/AddOrders';
import BottomArea from '../../components/common/BottomArea';

const SaleOrders = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Sales Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        // rightIcon={'user-plus'}
        // onRightPress={''}
      />
      <ScrollView style={styles.container}>
        <SalesOrderInfo />
        <AddOrderSection
          stockHeading="Item/Products"
          stockButtonText="Add Product ＋"
        />

        <Summary showPaymentDropdown={true} />
        <BottomArea
          buttonText="Submit Sales Order"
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

export default SaleOrders;
