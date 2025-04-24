import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/Sales-purchaseInvoice/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import TaxesAndDiscounts from '../../components/orders/Taxes&Discounts';
import ProductandSevices from '../../components/orders/Products&Services';
import RemarksPaymentTerms from '../../components/Sales-purchaseInvoice/PaymentTerms';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import LogisticsForm from '../../components/Sales-purchaseInvoice/Logistics';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const PurchaseInvoice = ({navigation}) => {
  return (
    <>
      <Header></Header>
      <ScrollView style={styles.container}>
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
        <ProductandSevices
          showInvoice={false}
          title="Product/Services"
          onProductSelect={product => console.log('Product selected:', product)}
          showDispatch={false}
          showDeliveryLocation={false}
          showSwitch={false}
        />

        <TaxesAndDiscounts />
        <LogisticsForm />
        <Summary />
        <RemarksPaymentTerms />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Next"
        buttonColor="#07624C"
        textColor="#FFFFFF"
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default PurchaseInvoice;
