import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import BottomNav from '../common/NavBar';
import Header from '../common/Header';


const ReceivablesDetail = ({route}) => {

  const navigation = useNavigation();

  return (
    <>
      <Header
        title="Receivables Detail"
        leftIcon="chevron-left"
        rightIcon="menu"
        onLeftPress={() => navigation.goBack()}
        onRightPress={() => console.log('Open Settings')}
      />

      <View style={styles.container}>
        {/* <Payments title={"Invoices"} /> */}
       
      </View>
      <BottomNav />
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10, backgroundColor: '#F5F5F5'},
 
});

export default ReceivablesDetail;
