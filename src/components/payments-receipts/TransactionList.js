import React from 'react';
import {View, StyleSheet} from 'react-native';
import TransactionItem from './TransactionItem';

const TransactionList = ({transactions, type = 'payment'}) => {
  return (
    <View style={styles.transactionsList}>
      {transactions.map(item => (
        <TransactionItem key={item.id} item={item} type={type} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  transactionsList: {
    gap: 12,
  },
});

export default TransactionList;
