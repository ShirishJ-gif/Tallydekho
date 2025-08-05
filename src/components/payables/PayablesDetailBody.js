import React from 'react';
import {useNavigation} from '@react-navigation/native';
import DetailList from '../recievables/DetailList';
import FilterModalTwo from '../Modal/FilterModalTwo';
import {payments} from '../recievables/RecievablesDetailBody';

const PayablesBody = () => {
  const navigation = useNavigation();
  return (
    <DetailList
      data={payments}
      onItemPress={item =>
        navigation.navigate('invoice', {status: item.status})
      }
      headerTitle="Invoices"
      FilterModalComponent={FilterModalTwo}
    />
  );
};

export default PayablesBody;
