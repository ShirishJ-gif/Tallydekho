import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/common/Header';
import EntryType from '../components/Quotations/EntryType';
import QuotationsSummary from '../components/Quotations/Summary';
import TermsAndConditions from '../components/Quotations/Terms&Conditions';
import AddLogisticsSection from '../components/Quotations/AddLogistics';
import BottomArea from '../components/common/BottomArea';
import Colors from '../utils/Colors';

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
        <AddLogisticsSection />
        <QuotationsSummary />
        <TermsAndConditions />
        <BottomArea
          buttonText="Submit Quotation"
          secondButtonText="Share PDF"
        />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 2,
  },
});

export default Quotation;
