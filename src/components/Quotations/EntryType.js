import React, {useState} from 'react';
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

const EntryType = () => {
  const [quotationNo, setQuotationNo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const filteredPeople = peopleList.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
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
        <Text style={QuotationStyles.label}>Customer Selection</Text>
        <View style={QuotationStyles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={{marginRight: 8}}
          />

          <TextInput
            value={selectedCustomer || searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              setSelectedCustomer('');
            }}
            placeholder="Search Customer"
            placeholderTextColor="#8F939E"
            style={QuotationStyles.input1}
          />

          <View
            style={{
              width: 1,
              height: 20,
              backgroundColor: '#ccc',
              marginRight: 8,
            }}
          />
          <TouchableOpacity onPress={() => setShowVendorModal(true)}>
            <Icon
              name="add-outline"
              size={24}
              color="#8F939E"
              style={{marginLeft: 8}}
            />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 1 ? (
          filteredPeople.length > 0 ? (
            <TouchableOpacity
              style={QuotationStyles.resultItem}
              onPress={() => {
                setSelectedCustomer(filteredPeople[0]);
                setSearchQuery('');
              }}>
              <Icon
                name="person-outline"
                size={18}
                color="#444"
                style={{marginRight: 8}}
              />
              <Text style={QuotationStyles.resultText}>
                {filteredPeople[0]}
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={QuotationStyles.noResult}>No results found</Text>
          )
        ) : null}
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
          style={QuotationStyles.input}
          placeholder="-"
          placeholderTextColor={'#8f939E'}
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
