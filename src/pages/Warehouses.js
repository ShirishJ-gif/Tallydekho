import React from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';
import Colors from '../utils/Colors';
import BottomNav from '../components/common/NavBar';
import WarehouseList from '../components/stocksManagement/WarehouseList';

const Warehouses = () => {
  const navigation = useNavigation();
  return (
    <>
      <Header
        title="Warehouses"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView style={styles.container}>
        <WarehouseList />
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

export default Warehouses;
