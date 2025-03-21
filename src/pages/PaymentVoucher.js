import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/paymentVoucher/Header';
import PartyInformation from '../components/paymentVoucher/PartyInformation';

const Paymentvoucher = ({navigation}) => {
  return (
    <>
      <Header></Header>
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
