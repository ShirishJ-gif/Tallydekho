import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Header from '../components/common/Header';
import {useNavigation} from '@react-navigation/native';
import BottomNav from '../components/common/NavBar';
import PaymentBody from '../components/payments/PaymentsBody';
import PaymentCard from '../components/payments/PaymentsCard';
import Colors from '../utils/Colors';

const PaymentsScreen = ({route}) => {
  const {label, amount, change} = route.params;
  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Payments"
        leftIcon="chevron-left"
        rightIconType="Ionicons"
        rightIcon="filter"
        onLeftPress={() => navigation.goBack()}
        // onRightPress={() => console.log('Open Settings')}
      />
      <View style={styles.container}>
        <PaymentCard label={'Total Payments'} />
        <PaymentBody></PaymentBody>

        {/* <Text style={styles.title}>{label}</Text>
        <Text style={styles.amount}>Amount: {amount}</Text>
        <Text style={styles.change}>Change: {change}</Text>

         */}
      </View>
      <BottomNav></BottomNav>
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

export default PaymentsScreen;
