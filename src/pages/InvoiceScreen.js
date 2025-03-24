import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import Table from '../components/Invoice/Table';
import InvoiceComponent from '../components/Invoice/SalesOrder';
import Narration from '../components/Invoice/Narration';
import {useNavigation} from '@react-navigation/native';


const InvoiceScreen = () => {
  const navigation = useNavigation();
  return (
    <>
      <Header
        title="Invoice#001"
        leftIcon="chevron-left"
        rightIcon="file"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />
      <ScrollView style={styles.container}>
        <InvoiceComponent></InvoiceComponent>
        <Table></Table>
        <Narration></Narration>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    padding: 16,
  },
});

export default InvoiceScreen;
