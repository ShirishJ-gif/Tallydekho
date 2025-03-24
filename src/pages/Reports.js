import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler} from 'react-native';
import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';

const Reports = () => {
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.reset({
          index: 0,
          routes: [{name: 'dashboard'}],
        });
        return true; // Prevent default back action
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [navigation]),
  );

  const navigation = useNavigation();
  return (
    <>
      {/* <Header /> */}
      <Header
        title="Reports"
        leftIcon="chevron-left"
        rightIcon="menu"
        onLeftPress={() => navigation.navigate('dashboard')}
        onRightPress={() => console.log('Open Settings')}
      />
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

export default Reports;
