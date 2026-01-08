import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomSwitch from '../common/CustomSwitch';
import Colors from '../../utils/Colors';
import CustomDatePicker from '../Sales-purchaseInvoice/CustomDatePicker';
import AddProductSection from './AddProduct';
import AddVendorModal from '../Sales-purchaseInvoice/VendorModal';
import ToolTip from '../Sales-purchaseInvoice/ToolTip';
import QuotationStyles from './css/QuotationStyles';
import SearchCustomer from '../common/SearchCustomer';

const peopleList = [
  'Amit Sharma',
  'Ravi Kumar',
  'Priya Soni',
  'Neha Agarwal',
  'Karan Mehta',
  'Deepak Jain',
  'Riya Singh',
  'Arjun Verma',
  'Swati Joshi',
  'Nikhil Bansal',
];

const EntryType = ({scrollViewRef}) => {
  const [quotationNo, setQuotationNo] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);

  // Refs for input navigation
  const customerInputRef = useRef(null);
  const referenceNoInputRef = useRef(null);

  const handleCustomerSelect = customer => {
    console.log('Selected customer:', customer);
  };
  return (
    <View style={QuotationStyles.container}>
      <View style={QuotationStyles.header}>
        <View style={QuotationStyles.marginRight8}>
          <ToolTip label="Regular" />
        </View>
        <CustomSwitch />
      </View>
      <View style={QuotationStyles.marginTop10}>
        <View style={QuotationStyles.rowContainer}>
          <View style={QuotationStyles.halfField}>
            <Text style={QuotationStyles.label}>Quotation No.</Text>
            <TextInput
              style={[QuotationStyles.input, {height: 40}]}
              placeholder="QTN-TD-0001"
              value={quotationNo}
              onChangeText={setQuotationNo}
              placeholderTextColor="#8F939E"
            />
          </View>
          <View style={QuotationStyles.halfField}>
            <Text style={QuotationStyles.label}>Quotation Date</Text>
            <CustomDatePicker />
          </View>
        </View>
      </View>

      <View style={QuotationStyles.marginTop1}>
        <SearchCustomer
          label="Customer Selection"
          peopleList={peopleList}
          onCustomerSelect={handleCustomerSelect}
          vendorModalHeader="Add New Customer"
          enableAddCustomer={true}
          showShippingAddress={true}
          scrollViewRef={scrollViewRef}
          inputRef={customerInputRef}
          nextInputRef={referenceNoInputRef}
          returnKeyType="next"
        />
      </View>
      <View style={QuotationStyles.marginTop12}>
        <View style={QuotationStyles.field}>
          <Text style={QuotationStyles.label}>Quotation Validity</Text>
          <CustomDatePicker />
        </View>
      </View>

      <View style={QuotationStyles.field}>
        <Text style={QuotationStyles.label}>Reference No. (Optional)</Text>
        <TextInput
          ref={referenceNoInputRef}
          style={QuotationStyles.input}
          placeholder="-"
          placeholderTextColor={'#8f939E'}
          returnKeyType="done"
        />
      </View>

      <View style={QuotationStyles.field}>
        <Text style={QuotationStyles.label}>Narration/Notes</Text>
        <TextInput
          style={[QuotationStyles.input, {height: 50}]}
          multiline
          placeholder="Enter Notes"
          placeholderTextColor={'#8F939E'}
        />
      </View>

      <AddProductSection />

      {/* Vendor Modal */}
      <AddVendorModal
        visible={showVendorModal}
        onClose={() => setShowVendorModal(false)}
        showShippingAddress={true} // or false
        showfirstButton={false}
        showSecondButton={true}
        headerText="Add New Customer"
        vendorNameLabel="Name"
        placeholderName="Party A"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // All styles moved to QuotationStyles.js
});

export default EntryType;
