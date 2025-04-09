import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import VehicleSection from '../../components/notes/Vehicles';

const DeliveryNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Delivery Notes"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Customer Name "
          customerList={['John Mickaela', 'Dominic Torettoe']}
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
          showDispatch={true}
          showDeliveryLocation={true}
        />
        <VehicleSection/>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default DeliveryNote;
