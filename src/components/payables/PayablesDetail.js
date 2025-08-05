import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Header from '../common/Header';
import PayablesBody from './PayablesDetailBody';
import Colors from '../../utils/Colors';

const PayablesDetail = ({route}) => {
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Payables Detail"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        // onRightPress={() => console.log('Open Settings')}
      />

      <ScrollView style={styles.container}>
        <PayablesBody />
        {/* <Payments title={"Invoices"} /> */}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default PayablesDetail;
