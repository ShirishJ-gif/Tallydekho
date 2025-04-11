// import React from 'react';
// import {StyleSheet, ScrollView} from 'react-native';
// import Header from '../../components/common/Header';
// import CustomerSelector from '../../components/notes/CustomerSelector';
// import ProductandSevices from '../../components/notes/ProductServices';
// import VehicleSection from '../../components/notes/Vehicles';

// const DeliveryNote = ({navigation}) => {
//   return (
//     <>
//       <Header
//         title="Create Delivery Notes"
//         leftIcon="chevron-left"
//         onLeftPress={() => navigation.goBack()}
//       />
//       <ScrollView style={styles.container}>
//         <CustomerSelector
//           heading="Party Information"
//           subHeading="Customer Name "
//           customerList={['John Mickaela', 'Dominic Torettoe']}
//           entryLabel="Type"
//           entrySubLabel="Optional(Default)"
//           onCustomerSelect={name => console.log('Selected customer:', name)}
//           showEntryMode={true}
//           showAddNew={true}
//           onAddNewCustomer={() => console.log('Add New pressed')}
//         />
//         <ProductandSevices
//           showInvoice={false}
//           title="Product/Services"
//           // allProducts={['Keyboard', 'Mouse', 'Monitor']}
//           onProductSelect={product => console.log('Product selected:', product)}
//           showDispatch={true}
//           showDeliveryLocation={true}
//         />
//         <VehicleSection/>
//       </ScrollView>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1, padding: 10, backgroundColor: Colors.backgroundColorPrimary},
// });

// export default DeliveryNote;

import React, {useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import Header from '../../components/common/Header';
import CustomerSelector from '../../components/notes/CustomerSelector';
import ProductandSevices from '../../components/notes/ProductServices';
import VehicleSection from '../../components/notes/Vehicles';
import AddNewVendorBottomSheet from '../../components/common/NewVendorModal';
import Colors from '../../utils/Colors';

const DeliveryNote = ({navigation}) => {
  const [vendorModalVisible, setVendorModalVisible] = useState(false);

  const [customerList, setCustomerList] = useState([
    'John Mickaela',
    'Dominic Torettoe',
  ]);

  const handleAddVendor = vendor => {
    if (vendor && vendor.businessName?.trim() !== '') {
      setCustomerList(prev => [...prev, vendor.businessName.trim()]);
    }
    setVendorModalVisible(false);
  };
  return (
    <>
      <Header
        title="Create Delivery Note"
        leftIcon="chevron-left"
        onLeftPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <CustomerSelector
          heading="Party Information"
          subHeading="Customer Name "
          // customerList={['John Mickaela', 'Dominic Torettoe']}
          customerList={customerList}
          onAddNewCustomer={() => setVendorModalVisible(true)}
          entryLabel="Type"
          entrySubLabel="Optional(Default)"
          onCustomerSelect={name => console.log('Selected customer:', name)}
          showEntryMode={true}
          showAddNew={true}
          // onAddNewCustomer={() => console.log('Add New pressed')}
        />
        <AddNewVendorBottomSheet
          visible={vendorModalVisible}
          onClose={() => setVendorModalVisible(false)}
          onAddVendor={handleAddVendor}
        />

        <ProductandSevices
          showInvoice={false}
          title="Product/Services"
          onProductSelect={product => console.log('Product selected:', product)}
          showDispatch={true}
          showDeliveryLocation={true}
          showAmountWithCurrency={false}
        />
        <VehicleSection />

        {/* Scrollable Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 10,
    paddingBottom: 10, // Ensure enough space for button
    backgroundColor: Colors.backgroundColorPrimary,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#07624C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default DeliveryNote;
