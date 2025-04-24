import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import ReferenceRemarksForm from '../../components/notes/ReferenceRemarks';
import AddNewVendorBottomSheet from '../../components/common/NewVendorModal';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const CreditNote = ({navigation}) => {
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
        title="Create Credit Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          customerList={customerList}
          onAddNewCustomer={() => setVendorModalVisible(true)}
        />
        <AddNewVendorBottomSheet
          visible={vendorModalVisible}
          onClose={() => setVendorModalVisible(false)}
          onAddVendor={handleAddVendor} // 👈 pass the callback here
        />
        <ProductandSevices showSwitchWithtext={false} />
        <ReferenceRemarksForm />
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

export default CreditNote;
