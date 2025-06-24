import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
// import Header from '../../components/Sales-purchaseInvoice/Header';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import PurchaseInvoiceInfo from '../../components/Sales-purchaseInvoice/PurchaseInvoiceInfo';
import AddOrderSection from '../../components/orders/AddOrders';
import Header from '../../components/common/Header';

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
      <ScrollView style={styles.container}>
        <PurchaseInvoiceInfo />
        <AddOrderSection stockButtonText="Add Product ＋" />
        <Summary showPaymentDropdown={true} />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Save as Draft"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton={true}
        secondButtonText="Submit Invoice"
        // secondButtonColor="#F7F9FC"
      />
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

export default PurchaseInvoice;
