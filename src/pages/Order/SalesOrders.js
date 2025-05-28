import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import PartyInformation from '../../components/orders/PartyInformation';
import ProductandSevices from '../../components/orders/Products&Services';
import Remarks from '../../components/orders/Remarks';
import LogisticsCard from '../../components/orders/Logistics';
import TaxesAndDiscounts from '../../components/orders/Taxes&Discounts';
import AddNewVendorBottomSheet from '../../components/common/NewVendorModal';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import ValidityPeriodDropdown from '../../components/orders/ValidityPeriod';
import CustomBottomButton from '../../components/common/BottomButton';
import LogisticEntryModal from '../Filter/LogisticEntryModal';
import ProductEntryModal from '../Filter/AddNewProductModal';

const SaleOrders = ({navigation}) => {
  const [vendorModalVisible, setVendorModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [customerList, setCustomerList] = useState([
    'John Doeloe',
    'John Doesmatik',
  ]);

  const handleAddVendor = vendor => {
    if (vendor && vendor.businessName?.trim() !== '') {
      setCustomerList(prev => [...prev, vendor.businessName.trim()]);
    }
    setVendorModalVisible(false);
  };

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
          // customerList={['John Doeloe', 'John Doemastik']}
          customerList={customerList}
          onAddNewCustomer={() => setVendorModalVisible(true)}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          showPersonalinformation={true}
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          // onAddNewCustomer={() => console.log('Add New pressed')}
        />
        <AddNewVendorBottomSheet
          visible={vendorModalVisible}
          onClose={() => setVendorModalVisible(false)}
          onAddVendor={handleAddVendor}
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
        <LogisticsCard showDeliveryDate={false} showRefNumber={false} />
        <Summary />
        <ValidityPeriodDropdown />
        <Remarks />
      </ScrollView>
      <CustomBottomButton
        onPress={() => setModalVisible(true)}
        buttonText="Next"
        buttonColor="#07624C"
        textColor="#FFFFFF"
      />
      <LogisticEntryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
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

export default SaleOrders;
