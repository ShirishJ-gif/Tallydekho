import React from 'react';
import {
  StyleSheet,
  ScrollView,
} from 'react-native';
import Header from '../components/salesInvoice/Header';
import PartyInformation from '../components/salesInvoice/PartyInformation';
import TaxesAndDiscounts from '../components/salesInvoice/Taxes';
import LogisticsForm from '../components/salesInvoice/Logistics';
import ProductServices from '../components/salesInvoice/ProductServices';
import Footer from '../components/salesInvoice/Footer';


const SalesInvoiceScreen = ({navigation}) => {
 
  return (
    <>
      <Header></Header>
      <ScrollView style={styles.container}>
        <PartyInformation></PartyInformation>
        <ProductServices></ProductServices>
        <TaxesAndDiscounts></TaxesAndDiscounts>
        <LogisticsForm></LogisticsForm>
        {/* <Footer></Footer> */}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default SalesInvoiceScreen;
