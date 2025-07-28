import React , {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import DetailList from './DetailList';
import FilterModalTwo from '../Modal/FilterModalTwo';

export const payments = [
  {
    id: '1',
    title: 'Sales Revenue',
    date: 'Jan, 20 2025',
    amount: '₹100,000',
    status: 'Paid',
  },
  {
    id: '2',
    title: 'Vendor Payments',
    date: 'Mar, 30 2025',
    amount: '₹200,000',
    status: 'Paid',
  },
  {
    id: '3',
    title: 'Marketing Expenses',
    date: 'Mar, 30 2025',
    amount: '₹300,000',
    status: 'Unpaid',
  },
  {
    id: '4',
    title: 'Sales Revenue',
    date: 'Jan, 01 2020',
    amount: '₹400,000',
    status: 'Paid',
  },
  {
    id: '5',
    title: 'Marketing Expenses',
    date: 'Jan, 20 2023',
    amount: '₹500,00',
    status: 'Partial',
  },
];

const RecievablesBody = () => {
  const navigation = useNavigation();

  const [filters, setFilters] = useState({
    dueDate: '',
    amount: '',
    status: '',
  });

  const handleApplyFilters = newFilters => {
    setFilters(newFilters);
  };

  return (
    <DetailList
      data={payments}
      filters={filters} // pass filters
      onItemPress={item =>
        navigation.navigate('invoice', {status: item.status})
      }
      headerTitle="Invoices"
      FilterModalComponent={props => (
        <FilterModalTwo
          {...props}
          applyFilters={handleApplyFilters}
          currentFilters={filters}
        />
      )}
    />
  );
};

export default RecievablesBody;
