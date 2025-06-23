import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import DebitNoteInfo from '../../components/notes/DebitNoteInfo';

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
      <DebitNoteInfo/>
        <Summary showPaymentDropdown={false} />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Submit Credit Note"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton={true}
        secondButtonText="Share PDF"
        // secondButtonColor="#F7F9FC"
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 3,
  },
});

export default DebitNote;
