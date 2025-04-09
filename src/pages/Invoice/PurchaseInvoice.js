import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/purchaseInvoice/Header';
import PartyInformation from '../../components/purchaseInvoice/PartyInformation';
import ProductServices from '../../components/purchaseInvoice/ProductServices';
import TaxesAndDiscounts from '../../components/purchaseInvoice/Taxes';
import LogisticsForm from '../../components/purchaseInvoice/Logistics';
import CustomerSelector from '../../components/notes/CustomerSelector';

const PurchaseInvoice = ({navigation}) => {
  return (
    <>
      <Header></Header>
      <ScrollView style={styles.container}>
        {/* <PartyInformation></PartyInformation> */}

        <CustomerSelector
          heading="Party Information"
          subHeading="Vendor"
          customerList={['John Doeloe', 'John Doemastik']}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          onAddNewCustomer={() => console.log('Add New pressed')}
        />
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

export default PurchaseInvoice;
