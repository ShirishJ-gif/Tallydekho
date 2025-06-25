import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import AddSection from '../../components/Sales-purchaseInvoice/AddSection';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import SalesInvoiceInfo from '../../components/Sales-purchaseInvoice/SalesInvoiceInfo';
import PaymentCollection from '../../components/Sales-purchaseInvoice/PaymentCollection';
import BottomArea from '../../components/common/BottomArea';

const SalesInvoiceScreen = ({navigation}) => {
  return (
    <>
      <Header
        title="Invoice Creation"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        // rightIcon={'user-plus'}
        // onRightPress={() => navigation.navigate('createParty')}
      />
      <ScrollView style={styles.container}>
        <SalesInvoiceInfo />
        <AddSection
          stockHeading="Item/Services"
          stockButtonText="Add Product ＋"
        />
        <PaymentCollection />
        <Summary showPaymentDropdown={true} />
        <BottomArea
          buttonText="Submit Invoice"
          showSecondButton={false}
          onPress={() => console.log('Pressed')}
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

export default SalesInvoiceScreen;
