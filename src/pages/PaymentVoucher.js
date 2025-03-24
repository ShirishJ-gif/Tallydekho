import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import PartyInformation from '../components/paymentVoucher/PartyInformation';
import Header from '../components/common/Header';

const Paymentvoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Payment Voucher"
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

export default Paymentvoucher;
