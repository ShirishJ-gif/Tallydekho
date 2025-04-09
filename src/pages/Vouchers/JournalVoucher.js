import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import PartyInformation from '../../components/ContraVoucher/PartyInformation';

const JournalVoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Journal Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <PartyInformation></PartyInformation>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default JournalVoucher;
