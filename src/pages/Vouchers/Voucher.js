import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import VoucherInfo from '../../components/voucher/VoucherInfo';
import VoucherForm from '../../components/voucher/VoucherType';
import BottomArea from '../../components/common/BottomArea';

const Paymentvoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Vouchers"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <VoucherInfo />
        <VoucherForm />
        <BottomArea buttonText="Submit Voucher" />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 8,
  },
});

export default Paymentvoucher;
