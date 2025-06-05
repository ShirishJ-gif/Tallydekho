import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/common/Header';
import CustomBottomButton from '../components/common/BottomButton';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import EntryType from '../components/Quotations/EntryType';
import QuotationsSummary from '../components/Quotations/Summary';
import TermsAndConditions from '../components/Quotations/Terms&Conditions';
import QuotationDetails from '../components/Quotations/QuotationsDetails';

const Quotation = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Quotation"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <EntryType
          labelOne="Quotation No."
          labelTwo="Quotation Date"
          labelThree="Customer Name"
          labelFour="Quotation Validity"
          labelFive="Reference No. (Optional)"
          labelSix='Narration/Notes'
        />
        <QuotationDetails />
        <QuotationsSummary />
        <TermsAndConditions />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Submit Delivery Note"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton="true"
        secondButtonText="Share PDF"
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 2,
  },
});

export default Quotation;
