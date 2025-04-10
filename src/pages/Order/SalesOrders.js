import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import PartyInformation from '../../components/orders/PartyInformation';
import ProductandSevices from '../../components/orders/Products&Services';
import Remarks from '../../components/orders/Remarks';
import LogisticsCard from '../../components/orders/Logistics';
import TaxesAndDiscounts from '../../components/orders/Taxes&Discounts';

const SaleOrders = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Sales Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={'user-plus'}
        onRightPress={''}
      />
      <ScrollView style={styles.container}>
        <PartyInformation
          heading="Party Information"
          subHeading="Vendor"
          customerList={['John Doeloe', 'John Doemastik']}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          showPersonalinformation={true}
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          onAddNewCustomer={() => console.log('Add New pressed')}
        />
        <ProductandSevices
          showInvoice={false}
          title="Product/Services"
          onProductSelect={product => console.log('Product selected:', product)}
          showDispatch={false}
          showDeliveryLocation={false}
          showSwitch={false}
        />
        <TaxesAndDiscounts/>
        <LogisticsCard showDeliveryDate={false} showRefNumber={false} />

        <Remarks />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default SaleOrders;
