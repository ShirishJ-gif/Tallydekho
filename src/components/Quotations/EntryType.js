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
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{marginRight: 8}}>
          <ToolTip label="Regular" />
        </View>
        <CustomSwitch />
      </View>
      <View style={{marginTop: 10}}>
        <View style={styles.rowContainer}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Quotation No.</Text>
            <TextInput
              style={[styles.input, {height: 40}]}
              placeholder="QTN-TD-0001"
              value={quotationNo}
              onChangeText={setQuotationNo}
              placeholderTextColor="#8F939E"
            />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Quotation Date</Text>
            <CustomDatePicker />
          </View>
        </View>
      </View>

      <View style={{marginTop: 1}}>
        <Text style={styles.label}>Customer Selection</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={styles.iconLeft}
          />

          <TextInput
            value={selectedCustomer || searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              setSelectedCustomer('');
            }}
            placeholder="Search Customer"
            placeholderTextColor="#8F939E"
            style={styles.input1}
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
              style={styles.iconRight}
            />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 1 ? (
          filteredPeople.length > 0 ? (
            <TouchableOpacity
              style={styles.resultItem}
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
              <Text style={styles.resultText}>{filteredPeople[0]}</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          )
        ) : null}
      </View>
      <View style={{marginTop: 12}}>
        <View style={styles.field}>
          <Text style={styles.label}>Quotation Validity</Text>
          <CustomDatePicker />
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Reference No. (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="-"
          placeholderTextColor={'#8f939E'}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Narration/Notes</Text>
        <TextInput
          style={[styles.input, {height: 60}]}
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
  container: {
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 10,
    marginTop: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '400',
    color: Colors.secondaryText,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    padding: 10,
    backgroundColor: Colors.white,
    color: Colors.primaryText,
    paddingVertical: 12,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  halfField: {
    flex: 1,
    marginRight: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    paddingVertical: 1,
  },
  input1: {
    flex: 1,
    height: 40,
    color: '#000',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
  },
});

export default EntryType;
