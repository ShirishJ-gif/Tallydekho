import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import Header from '../components/common/Header';
import Colors from '../utils/Colors';
import Receivables from './Receivables';
import Payables from './Payables';
import Payments from './Payments';
import Receipts from './Receipts';
import BankBalance from './BankBalance';
import LoansODs from './LoansODs';
import CashInHand from './CashInHand';

const CashDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {label, amount, change} = route.params;

  let content = null;
  switch (label) {
    case 'Receivables':
      content = (
        <>
          <Receivables />
        </>
      );
      break;
    case 'Payments':
      content = (
        <>
          <Payments />
        </>
      );
      break;
    case 'Receipts':
      content = (
        <>
          <Receipts />
        </>
      );
      break;
    case 'Payables':
      content = (
        <>
          <Payables />
        </>
      );
      break;
    case 'Bank Balances':
      content = (
        <>
          <BankBalance />
        </>
      );
      break;
    case 'Cash in Hand':
      content = (
        <>
          <CashInHand />
        </>
      );
      break;
    case 'Loans/ODs':
      content = <LoansODs />;
      break;
    default:
      content = <Text>No details available.</Text>;
  }

  const needsScrollView = !['Payments', 'Receipts'].includes(label);

  return (
    <>
      <Header
        title={label}
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      {needsScrollView ? (
        <ScrollView style={styles.container}>{content}</ScrollView>
      ) : (
        <View style={styles.container}>{content}</View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 10,
  },
});

export default CashDetailScreen;
