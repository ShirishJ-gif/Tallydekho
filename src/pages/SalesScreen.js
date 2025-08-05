import React, {useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import BottomNav from '../components/common/NavBar';
import SalesSummary from '../components/sales/SalesCard';
import SalesBody from '../components/sales/SalesBody';
import {useNavigation} from '@react-navigation/native';
import Header from '../components/common/Header';
import Colors from '../utils/Colors';

const SalesScreen = () => {
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Sales"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView showsVerticalScrollIndicator={false}  style={styles.container}>
        <View style={styles.contentContainer}>
          <SalesSummary />
          <SalesBody />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
    paddingHorizontal: 8,
    marginTop: 10,
    marginBottom:10
    
  },
  contentContainer: {
    // paddingBottom: 10,
  },
});

export default SalesScreen;
