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
import AddVendorModal from '../Sales-purchaseInvoice/VendorModal';
import CustomCalendarnew from './Calender';
import ToolTip from '../Sales-purchaseInvoice/ToolTip';
import SearchCustomer from '../common/SearchCustomer';
import {peopleList} from '../../utils/Constants';

const PurchaseOrderInfo = () => {
  const [poNumber, setPoNumber] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    poDate: new Date(),
    dueDate: new Date(),
    expectedDate: new Date(),
  });

  const handleDatePress = fieldKey => {
    setSelectedDateField(fieldKey);
    setShowCalendar(true);
  };

  const handleDateSelected = date => {
    setDateValues(prev => ({
      ...prev,
      [selectedDateField]: date,
    }));
    setShowCalendar(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={{marginLeft: 'auto', flexDirection: 'row', gap: 8}}>
          <ToolTip label="Regular" />
          {/* <Text style={styles.label}>Regular</Text> */}
          <CustomSwitch />
        </View>
      </View>

      {/* PO Number */}
      <View style={{marginTop: 0}}>
        <Text style={styles.label}>PO Number</Text>
        <TextInput
          value={poNumber}
          onChangeText={setPoNumber}
          placeholder="Enter PO Number"
          placeholderTextColor={'#8F939E'}
          style={styles.input}
        />
      </View>

      {/* PO Date & Due Date */}
      <View style={styles.inputRow}>
        <View style={styles.inputBox}>
          <Text style={styles.label}>PO Date</Text>
          <TouchableOpacity
            onPress={() => handleDatePress('poDate')}
            style={styles.iconInput}>
            <Icon name="calendar-outline" size={18} color="#8F939E" />
            <Text style={styles.dateText}>
              {dateValues.poDate.toLocaleDateString('en-GB')}
            </Text>
            <Icon
              name="chevron-down-outline"
              size={20}
              color="#8F939E"
              style={styles.chevronIcon}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Due Date</Text>
          <TouchableOpacity
            onPress={() => handleDatePress('dueDate')}
            style={styles.iconInput}>
            <Icon name="calendar-outline" size={18} color="#8F939E" />
            <Text style={styles.dateText}>
              {dateValues.dueDate.toLocaleDateString('en-GB')}
            </Text>
            <Icon
              name="chevron-down-outline"
              size={20}
              color="#8F939E"
              style={styles.chevronIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{marginTop: 2}}>
        <SearchCustomer
          peopleList={peopleList}
          onCustomerSelect={customer => console.log('Selected:', customer)}
          vendorModalHeader="Add New Customer"
          enableAddCustomer={true}
        />
      </View>

      {/* Expected Delivery Date */}
      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Expected Delivery Date</Text>
        <TouchableOpacity
          onPress={() => handleDatePress('expectedDate')}
          style={styles.iconInput}>
          <Icon name="calendar-outline" size={18} color="#8F939E" />
          <Text style={styles.dateText}>
            {dateValues.expectedDate.toLocaleDateString('en-GB')}
          </Text>
          <Icon
            name="chevron-down-outline"
            size={20}
            color="#8F939E"
            style={styles.chevronIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Vendor Modal */}
      <AddVendorModal
        visible={showVendorModal}
        onClose={() => setShowVendorModal(false)}
        vendorNameLabel=" Vendor Name"
        placeholderName="Party A"
      />

      {/* Custom Calendar Component */}
      {showCalendar && (
        <CustomCalendarnew
          visible={showCalendar}
          initialDate={dateValues[selectedDateField]}
          onSelectDate={handleDateSelected}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginTop: 2,
    backgroundColor: Colors.white,
    borderRadius: 10,
    flex: 1,
    overflow: 'visible',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    color: '#8F939E',
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  inputBox: {
    width: '48%',
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  iconInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  dateText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#000',
  },
  chevronIcon: {
    marginLeft: 'auto',
  },
});

export default PurchaseOrderInfo;
