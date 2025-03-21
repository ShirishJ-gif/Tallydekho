import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/purchaseInvoice/Header';
import PartyInformation from '../components/purchaseInvoice/PartyInformation';
import ProductServices from '../components/purchaseInvoice/ProductServices';
import TaxesAndDiscounts from '../components/purchaseInvoice/Taxes';
import LogisticsForm from '../components/purchaseInvoice/Logistics';

const PurchaseInvoiceScreen = ({navigation}) => {
  return (
    <>
     <Header></Header>
      <ScrollView style={styles.container}>
      <PartyInformation></PartyInformation>
      <ProductServices></ProductServices>
      <TaxesAndDiscounts></TaxesAndDiscounts>
      <LogisticsForm></LogisticsForm>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default PurchaseInvoiceScreen;
