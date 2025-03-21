import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/salesOrders/Header';

const SaleOrders = ({navigation}) => {
  return (
    <>
     <Header></Header>
      <ScrollView style={styles.container}></ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default SaleOrders;
