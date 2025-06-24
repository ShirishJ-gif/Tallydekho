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

const PurchaseOrderInfo = () => {
  const [poNumber, setPoNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    poDate: new Date(),
    dueDate: new Date(),
    expectedDate: new Date(),
  });

  const filteredPeople = peopleList.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
        <ToolTip label='Regular'/>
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

      {/* Vendor Selection */}
      <View style={{marginTop: 12}}>
        <Text style={styles.label}>Vendor Selection</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={styles.iconLeft}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search names..."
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
            <Icon name="add-outline" size={24} color="#8F939E" />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 1 ? (
          filteredPeople.length > 0 ? (
            <View style={styles.resultItem}>
              <Icon
                name="person-outline"
                size={18}
                color="#444"
                style={{marginRight: 8}}
              />
              <Text style={styles.resultText}>{filteredPeople[0]}</Text>
            </View>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          )
        ) : null}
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
    marginTop: 10,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  input1: {
    flex: 1,
    height: 40,
    color: '#000',
  },
  iconLeft: {
    marginRight: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  resultText: {
    fontSize: 15,
    color: '#333',
  },
  noResult: {
    marginTop: 10,
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
});

export default PurchaseOrderInfo;
