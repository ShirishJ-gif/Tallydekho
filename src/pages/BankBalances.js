import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import BottomNav from '../components/common/NavBar';
import Header from '../components/common/Header';
import PayableCard from '../components/payables/PayableCard';
import CardList from '../components/loans/CardList';
import BankBalanceBody from '../components/bankBalance/BankBalanceBody';
import Colors from '../utils/Colors';

const BankBalancesScreen = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Bank Balances"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <PayableCard label={'Total Balances'} />
        <CardList />
        <BankBalanceBody />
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
});

export default BankBalancesScreen;
