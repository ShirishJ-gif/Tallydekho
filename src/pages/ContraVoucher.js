import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/ContraVoucher/Header';
import PartyInformation from '../components/ContraVoucher/PartyInformation';

const Contravoucher = ({navigation}) => {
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

export default Contravoucher;
