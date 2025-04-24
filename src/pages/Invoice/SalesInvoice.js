import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/orders/Products&Services';
import TaxesAndDiscounts from '../../components/orders/Taxes&Discounts';
import LogisticsForm from '../../components/Sales-purchaseInvoice/Logistics';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import RemarksPaymentTerms from '../../components/Sales-purchaseInvoice/PaymentTerms';
import ProductServices from '../../components/salesInvoice/ProductServices';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const SalesInvoiceScreen = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Sales Invoice"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={'user-plus'}
        onRightPress={() => navigation.navigate('createParty')}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Customer Name"
          customerList={['John Doeloe', 'John Doemastik']}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          salesLedgerfield={true}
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
        {/* <ProductServices></ProductServices> */}
        <TaxesAndDiscounts />
        <LogisticsForm />
        <Summary />
        <RemarksPaymentTerms />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Submit"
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

export default SalesInvoiceScreen;
