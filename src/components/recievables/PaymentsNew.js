import React from 'react';
import {useNavigation} from '@react-navigation/native';
import OutstandingPaymentsList from './OutstandingPaymentsList';

const data4 = [
  {name: 'Marqus Horizon', amount: '₹5000.00'},
  {name: 'Diego Ashley', amount: '₹2550.00'},
  {name: 'Dolores Patrick', amount: '₹1050.00'},
  {name: 'Julia Martinez', amount: '₹9500.00'},
  {name: 'Papito Balareik', amount: '₹6150.00'},
  {name: 'John drew', amount: '₹850.00'},
];

const PaymentsNew = () => {
  const navigation = useNavigation();
  return (
    <OutstandingPaymentsList
      data={data4}
      onItemPress={() => navigation.navigate('receivablesDetail')}
      sectionTitle="Outstanding Payments"
    />
  );
};

export default PaymentsNew;
