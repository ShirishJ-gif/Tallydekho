import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import LogisticEntryModal from '../Filter/LogisticEntryModal';
import Summary from '../../components/Sales-purchaseInvoice/Summary';

import SalesOrderInfo from '../../components/orders/SalesOrderInfo';
import AddOrderSection from '../../components/orders/AddOrders';

const SaleOrders = ({navigation}) => {
  // const [modalVisible, setModalVisible] = useState(false);
  return (
    <>
      <Header
        title="Create Sales Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        // rightIcon={'user-plus'}
        // onRightPress={''}
      />
      <ScrollView style={styles.container}>
        <SalesOrderInfo />
        <AddOrderSection
          stockHeading="Item/Products"
          stockButtonText="Add Product ＋"
        />

        <Summary showPaymentDropdown={true} />
      </ScrollView>
      <CustomBottomButton
        onPress={() => {}}
        // onPress={() => setModalVisible(true)}
        buttonText="Submit Sales Order"
        buttonColor="#07624C"
        textColor="#FFFFFF"
      />
      {/* <LogisticEntryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      /> */}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 3,
  },
});

export default SaleOrders;
