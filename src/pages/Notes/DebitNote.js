import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import ReferenceRemarksForm from '../../components/notes/ReferenceRemarks';

const DebitNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Debit Notes"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Vendor"
          customerList={['Vendor A', 'Vendor B']}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          onAddNewCustomer={() => console.log('Add New pressed')}
        />
        <ProductandSevices
          showInvoice={false}
          title="Product/Services"
          // allProducts={['Keyboard', 'Mouse', 'Monitor']}
          onProductSelect={product => console.log('Product selected:', product)}
        />
        <ReferenceRemarksForm></ReferenceRemarksForm>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default DebitNote;
