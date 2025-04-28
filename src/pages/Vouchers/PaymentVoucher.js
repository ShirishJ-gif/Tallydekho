import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import Remarks from '../../components/voucher/Remarks';
import AddNewVendorBottomSheet from '../../components/common/NewVendorModal';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import PaymentComponent from '../../components/voucher/Payment';
import CategoryComponent from '../../components/voucher/CategoryComponent';

const Paymentvoucher = ({navigation}) => {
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
        title="Create Payment Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Customer Name"
          // customerList={['John Doeloe', 'John Doemastik']}
          customerList={customerList}
          onAddNewCustomer={() => setVendorModalVisible(true)}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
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
        <PaymentComponent />
        <CategoryComponent/>
        <Remarks showReference={false} showRemarks={true} />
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

export default Paymentvoucher;
