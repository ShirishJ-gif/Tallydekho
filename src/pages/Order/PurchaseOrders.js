import React, {useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import Header from '../../components/common/Header';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';
import ProductEntryModal from '../Filter/AddNewProductModal';
import Summary from '../../components/Sales-purchaseInvoice/Summary';
import AddSection from '../../components/Sales-purchaseInvoice/AddSection';
import PurchaseOrderInfo from '../../components/orders/PurchaseOrderInfo';

const PurchaseOrders = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <>
      <Header
        title="Create Purchase Orders"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon={'user-plus'}
        // onRightPress={''}
      />
      <ScrollView style={styles.container}>
        <PurchaseOrderInfo />
        <AddSection
          stockHeading="Item/Services"
          stockButtonText="Add Product ＋"
        />
        <Summary showPaymentDropdown={true} />
      </ScrollView>
      <CustomBottomButton
        onPress={() => setModalVisible(true)}
        buttonText="Submit Invoice"
        buttonColor="#07624C"
        textColor="#FFFFFF"
      />
      <ProductEntryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.backgroundColorPrimary,
    marginBottom: 3,
  },
});

export default PurchaseOrders;
