import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import AddSection from '../../../components/salesPurchaseInvoice/AddSection';
import Summary from '../../../components/salesPurchaseInvoice/Summary';
import SalesInvoiceInfo from '../../../components/salesPurchaseInvoice/SalesInvoiceInfo';
import PaymentCollection from '../../../components/salesPurchaseInvoice/PaymentCollection';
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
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
  scrollContent: {
    padding: 8,
    paddingBottom: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default SalesInvoiceScreen;
