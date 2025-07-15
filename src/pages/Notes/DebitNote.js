import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import DebitNoteInfo from '../../components/notes/DebitNoteInfo';
import BottomArea from '../../components/common/BottomArea';

const DebitNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Debit Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <DebitNoteInfo />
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

export default DebitNote;
