import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import CreditNoteInfo from '../../components/notes/CreditNoteInfo';
import BottomArea from '../../components/common/BottomArea';

const CreditNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Credit Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <CreditNoteInfo />
        <Summary showPaymentDropdown={false} />
        <BottomArea />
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

export default CreditNote;
