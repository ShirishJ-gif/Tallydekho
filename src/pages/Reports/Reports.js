import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler} from 'react-native';
import Header from '../../components/common/Header';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';
import ReportBody from '../../components/reports/ReportsBody';

const Reports = () => {
  // useFocusEffect(
  //   React.useCallback(() => {
  //     const onBackPress = () => {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{name: 'dashboard'}],
  //       });
  //       return true;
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
        title="Reports"
        // leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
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

export default Reports;
