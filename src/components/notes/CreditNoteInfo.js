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
import CustomCalendarnew from '../orders/Calender';
import AddProductSection from '../Quotations/AddProduct';
import {peopleList, referenceInvoice} from '../../utils/Constants';
import ToolTip from '../Sales-purchaseInvoice/ToolTip';
import SearchCustomer from '../common/SearchCustomer';
import SearchReferenceDropdown from './ReferenceSearch';


const CreditNoteInfo = () => {
  const [debitNoteNumber, setDebitNoteNumber] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    dueDate: new Date(),
  });

  const handleInvoiceSelect = invoice => {
    console.log('Selected invoice:', invoice);
  };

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
        <View style={styles.switchRow}>
          {/* <Text style={styles.label}>Regular</Text> */}
          <ToolTip label="Regular" />
          <CustomSwitch />
        </View>
      </View>

      <View style={styles.inputRow}>
        <View style={styles.inputBox}>
          <Text style={styles.label}>Credit Note Number</Text>
          <TextInput
            value={debitNoteNumber}
            onChangeText={setDebitNoteNumber}
            placeholder="DN-0045"
            placeholderTextColor="#8F939E"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Credit Note Date</Text>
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

      <SearchCustomer
        peopleList={peopleList}
        onCustomerSelect={customer => console.log('Selected:', customer)}
        vendorModalHeader="Add New Customer"
        enableAddCustomer={false}
      />

      <SearchReferenceDropdown
        label="Reference Invoice"
        data={referenceInvoice}
        placeholder="Search Reference Invoice"
        iconName="document-text-outline"
        onSelect={handleInvoiceSelect}
      />
      {/* Notes */}
      <View style={styles.field}>
        <Text style={styles.label}>Narration/Notes</Text>
        <TextInput
          style={[styles.input, {height: 50}]}
          multiline
          placeholder="Enter Notes"
          placeholderTextColor="#8F939E"
        />
      </View>

      <AddProductSection stockButtonText="Add Return Items ＋" />

      <AddVendorModal
        visible={showVendorModal}
        onClose={() => setShowVendorModal(false)}
      />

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
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  switchRow: {
    marginLeft: 'auto',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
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
    color: '#000',
  },
  iconInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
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
  field: {
    marginTop: 10,
    marginBottom: 16,
  },
  section: {
    marginTop: 12,
  },
});

export default CreditNoteInfo;