import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Colors from '../utils/Colors';
import Header from '../components/common/Header';
import Card from '../components/CashInHand/Card';
import Payments from '../components/CashInHand/Payments';

const CashinHand = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Cash in Hand"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        // onRightPress={() => console.log('Open Settings')}
      />
      <View style={styles.container}>
        <Card label={'Net Cash Available'} />
        <Payments title={'Cash Balance'} />
        {/* 
        <Text style={styles.title}>{label}</Text>
        <Text style={styles.amount}>Amount: {amount}</Text>
        <Text style={styles.change}>Change: {change}</Text> */}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  // title: {
  //   fontSize: 22,
  //   fontWeight: 'bold',
  //   marginBottom: 12,
  // },
  // amount: {
  //   fontSize: 18,
  //   marginBottom: 6,
  //   color: '#333',
  // },
  // change: {
  //   fontSize: 16,
  //   color: '#777',
  // },
});

export default CashinHand;
