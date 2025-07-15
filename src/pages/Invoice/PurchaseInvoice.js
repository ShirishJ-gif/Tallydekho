import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
// import Header from '../../components/Sales-purchaseInvoice/Header';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import Colors from '../../utils/Colors';
import PurchaseInvoiceInfo from '../../components/Sales-purchaseInvoice/PurchaseInvoiceInfo';
import AddOrderSection from '../../components/orders/AddOrders';
import Header from '../../components/common/Header';
import BottomArea from '../../components/common/BottomArea';

const PurchaseInvoice = ({navigation}) => {
  return (
    <>
      {/* <Header /> */}
      <Header
        title=" Create Purchase Invoice"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={'upload'}
        // onRightPress={() => navigation.navigate('createParty')}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <PurchaseInvoiceInfo />
        <AddOrderSection stockButtonText="Add Product ＋" />
        <Summary showPaymentDropdown={true} />
        <BottomArea
          buttonText="Save as Draft"
          secondButtonText="Submit Invoice"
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

export default PurchaseInvoice;
