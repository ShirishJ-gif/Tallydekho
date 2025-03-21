import React from 'react';
import {View, StyleSheet} from 'react-native';

import BottomNav from '../components/common/NavBar';
import Header from '../components/stocksManagement/Header';
import StockCards from '../components/stocksManagement/StockCards';
import ProductList from '../components/stocksManagement/ProductsList';
import FilterBar from '../components/stocksManagement/Dropdown';

const StockManagement = () => {
  return (
    <>
      <Header />
      <View style={styles.container}>
      <FilterBar></FilterBar>
        <StockCards></StockCards>
        <ProductList></ProductList>
      </View>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#F8F9FA',
  },
});

export default StockManagement;
