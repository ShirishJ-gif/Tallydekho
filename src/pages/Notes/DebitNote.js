import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import ReferenceRemarksForm from '../../components/notes/ReferenceRemarks';
import AddNewVendorBottomSheet from '../../components/common/NewVendorModal';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const DebitNote = ({navigation}) => {
  const [vendorModalVisible, setVendorModalVisible] = useState(false);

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
        title="Create Debit Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Vendor"
          // customerList={['John Doeloe', 'John Doesmatik']}
          customerList={customerList}
          onAddNewCustomer={() => setVendorModalVisible(true)}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
        />
        <AddNewVendorBottomSheet
          visible={vendorModalVisible}
          onClose={() => setVendorModalVisible(false)}
          onAddVendor={handleAddVendor}
        />
        <ProductandSevices
          showInvoice={false}
          showSwitchWithtext={false}
          title="Product/Services"
          // allProducts={['Keyboard', 'Mouse', 'Monitor']}
          // showDeliveryLocation = {false}
          onProductSelect={product => console.log('Product selected:', product)}
        />
        <ReferenceRemarksForm/>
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

export default DebitNote;
