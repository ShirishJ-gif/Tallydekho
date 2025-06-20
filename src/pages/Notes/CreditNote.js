import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import ReferenceRemarksForm from '../../components/notes/ReferenceRemarks';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import CreditNoteInfo from '../../components/notes/CreditNoteInfo';

const CreditNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Credit Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CreditNoteInfo />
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
  },
});

export default CreditNote;
