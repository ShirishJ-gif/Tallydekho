import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import DeliveryNoteInfo from '../../components/notes/DeliveryNoteInfo';
import BottomArea from '../../components/common/BottomArea';

const DeliveryNote = ({navigation}) => {
  const [vendorModalVisible, setVendorModalVisible] = useState(false);

  const [customerList, setCustomerList] = useState([
    'John Mickaela',
    'Dominic Torettoe',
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
        title="Create Delivery Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <DeliveryNoteInfo />
        <Summary showPaymentDropdown={false} />
        <BottomArea
          buttonText="Submit Delivery Note"
          onPress={() => console.log('Delivery Note submitted')}
        />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 8,
    paddingBottom: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default DeliveryNote;