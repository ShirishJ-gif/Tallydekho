import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import Remarks from '../../components/voucher/Remarks';

const Paymentvoucher = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Payment Voucher"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Customer Name"
          customerList={['John Doeloe', 'John Doemastik']}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          onAddNewCustomer={() => console.log('Add New pressed')}
        />
        <Remarks showReference={false} showRemarks={true} />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default Paymentvoucher;
