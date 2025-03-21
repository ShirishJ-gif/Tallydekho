import React, {useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import BottomNav from '../components/common/NavBar';
import SalesSummary from '../components/sales/SalesCard';
import SalesBody from '../components/sales/SalesBody';
import Header from '../components/sales/Header';

const SalesScreen = () => {
  return (
    <>
      <Header></Header>
      <ScrollView style={styles.container}>
        <View style={styles.contentContainer}>
          <SalesSummary />
          <SalesBody />
        </View>
      </ScrollView>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
  },
  contentContainer: {
    paddingBottom: 10,
  },
});

export default SalesScreen;
