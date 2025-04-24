import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';
import Payments from '../components/recievables/Payments';
import PaymentNew from '../components/recievables/PaymentsNew';
import PaymentCard from '../components/payments/PaymentsCard';
import BottomNav from '../components/common/NavBar';
import Colors from '../utils/Colors';

const ReceivablesScreen = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Receivables"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        // onRightPress={() => console.log('Open Settings')}
      />

      <ScrollView style={styles.container}>
        <PaymentCard
          label={'Total Receivables'}
          rightComponent={
            <Text style={{fontSize: 12, color: Colors.secondaryText}}>
              Overdue vs. Total receivable.
            </Text>
          }
        />
        {/* <Payments title={'Outstanding Payments'} /> */}
        <PaymentNew />

        {/* <Text style={styles.title}>{label}</Text>
        <Text style={styles.amount}>Amount: {amount}</Text>
        <Text style={styles.change}>Change: {change}</Text> */}
      </ScrollView>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  // title: {
  //   fontSize: 22,
  //   fontWeight: 'bold',
  //   marginBottom: 12,
  // },
  // amount: {
  //   fontSize: 18,
  //   marginBottom: 6,
  //   color: '#333',
  // },
  // change: {
  //   fontSize: 16,
  //   color: '#777',
  // },
});

export default ReceivablesScreen;
