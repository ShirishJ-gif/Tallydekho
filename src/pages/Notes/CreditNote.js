import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import ReferenceRemarksForm from '../../components/notes/ReferenceRemarks';

const CreditNote = ({navigation}) => {
  return (
    <>
      <Header
        title="Create Credit Notes"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <CustomerSelector customerList={['John Doeloe', 'John Doesmatik']} />
        <ProductandSevices />
        <ReferenceRemarksForm />
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
});

export default CreditNote;
