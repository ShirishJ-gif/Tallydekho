import React from 'react';
import {View, StyleSheet} from 'react-native';
import Header from '../../common/Header';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../../utils/Colors';
import ReportBody from './ReportsBody';

const StockReports = () => {
  const navigation = useNavigation();
  return (
    <>
      {/* <Header /> */}
      <Header
        title="Reports"
        leftIcon="chevron-left"
        onLeftPress={navigation.goBack}
        // rightIconType="Ionicons"
        // rightIcon="filter"
        // onLeftPress={() => navigation.navigate('dashboard')}
        // onRightPress={() => console.log('Open Settings')}
      />
      <ReportBody />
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

export default StockReports;
