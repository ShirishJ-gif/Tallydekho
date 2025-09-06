import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
// import EntryType from '../../components/quotations/EntryType';
// import QuotationsSummary from '../../components/quotations/Summary';
// import TermsAndConditions from '../../components/quotations/Terms&Conditions';
import AddLogisticsSection from '../../components/Quotations/AddLogistics';
import BottomArea from '../../components/common/BottomArea';
import Colors from '../../utils/Colors';
import EntryType from '../../components/Quotations/EntryType';
import QuotationsSummary from '../../components/Quotations/Summary';
import TermsAndConditions from '../../components/Quotations/Terms&Conditions';

const Quotation = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Quotation"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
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
  scrollContent: {
    padding: 8,
    paddingBottom: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default Quotation;
