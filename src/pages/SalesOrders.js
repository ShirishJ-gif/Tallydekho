import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../components/common/Header';


const SaleOrders = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Sales Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={"user-plus"}
        onRightPress={""}
      />
      <ScrollView style={styles.container}></ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default SaleOrders;
