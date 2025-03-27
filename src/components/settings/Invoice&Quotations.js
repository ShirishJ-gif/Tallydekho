import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Header from '../common/Header';

const InvoiceQuotations = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Header
        title="Invoice & Quotations"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
  },
});

export default InvoiceQuotations;
