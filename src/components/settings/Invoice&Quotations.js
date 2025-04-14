import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Header from '../common/Header';
import Colors from '../../utils/Colors';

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
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default InvoiceQuotations;
