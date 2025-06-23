import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/Sales-purchaseInvoice/Header';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import PurchaseInvoiceInfo from '../../components/Sales-purchaseInvoice/PurchaseInvoiceInfo';
import AddSection from '../../components/Sales-purchaseInvoice/AddSection';

const PurchaseInvoice = ({navigation}) => {
  return (
    <>
      <Header />
      <ScrollView style={styles.container}>
        <PurchaseInvoiceInfo />
        <AddSection stockButtonText="Add Product ＋" />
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
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 3,
  },
});

export default PurchaseInvoice;
