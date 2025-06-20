import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/common/Header';
import CustomBottomButton from '../components/common/BottomButton';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import EntryType from '../components/Quotations/EntryType';
import QuotationsSummary from '../components/Quotations/Summary';
import TermsAndConditions from '../components/Quotations/Terms&Conditions';
import AddLogisticsSection from '../components/Quotations/AddLogistics';

const Quotation = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Quotation"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <EntryType />
        {/* <QuotationDetails /> */}
        <AddLogisticsSection/>
        <QuotationsSummary />
        <TermsAndConditions />
      </ScrollView>
      <CustomBottomButton
        onPress={() => console.log('Pressed')}
        buttonText="Submit Quotation"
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
