import React from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler} from 'react-native';
import StockCards from '../components/stocksManagement/StockCards';
import ProductList from '../components/stocksManagement/ProductsList';
import FilterBar from '../components/stocksManagement/Dropdown';
import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';
import Colors from '../utils/Colors';

const StockManagement = () => {
  // useFocusEffect(
  //   React.useCallback(() => {
  //     const onBackPress = () => {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{name: 'dashboard'}],
  //       });
  //       return true; // Prevent default back action
  //     };

  //     BackHandler.addEventListener('hardwareBackPress', onBackPress);

  //     return () =>
  //       BackHandler.removeEventListener('hardwareBackPress', onBackPress);
  //   }, [navigation]),
  // );

  const navigation = useNavigation();
  return (
    <>
      {/* <Header /> */}
      <Header
        title="Stock Management"
        // leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        // onLeftPress={() => }
        // onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView style={styles.container}>
        <FilterBar />
        <StockCards />
        <ProductList />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: Colors.backgroundColorPrimary,
  },
});

export default StockManagement;
