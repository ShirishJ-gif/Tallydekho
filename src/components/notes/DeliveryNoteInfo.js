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
import {peopleList} from '../../utils/Constants';
import DispatchInfo from './VehicleAndDispatch';
import AddDispatchSection from './AddDispatchSection';
import ToolTip from '../Sales-purchaseInvoice/ToolTip';

const DeliveryNoteInfo = () => {
  const [deliveryNoteNumber, setDeliveryNoteNumber] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDocumentQuery, setSearchDocumentQuery] = useState('');
  const [selectedDocument, setSelectedDocument] = useState('');
  const [showDocumentDropdown, setShowDocumentDropdown] = useState(false);
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [selectedDateField, setSelectedDateField] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateValues, setDateValues] = useState({
    poDate: new Date(),
    dueDate: new Date(),
    expectedDate: new Date(),
  });

  const document = [
    'Document 1',
    'Document 2',
    'Document 3',
    'Document 4',
    'Document 5',
    'Document 6',
    'Document 7',
    'Document 8',
    'Document 9',
  ];

  const filteredPeople = peopleList.filter(name =>
    name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredDocument = document.filter(name =>
    name.toLowerCase().includes(searchDocumentQuery.toLowerCase()),
  );

  // Show only first 4 documents by default
  const displayedDocuments = filteredDocument.slice(0, 4);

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
          <Text style={styles.label}>Delivery Note Number</Text>
          <TextInput
            value={deliveryNoteNumber}
            onChangeText={setDeliveryNoteNumber}
            placeholder="DN-0045"
            placeholderTextColor="#8F939E"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Debit Note Date</Text>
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

      {/* Customer Name */}
      <View style={styles.section}>
        <Text style={styles.label}>Customer Name</Text>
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
            placeholder="Search Customer"
            placeholderTextColor="#8F939E"
            style={styles.input1}
          />
        </View>

        {searchQuery.trim().length > 1 &&
          (filteredPeople.length > 0 ? (
            <View style={styles.resultItem}>
              <Icon
                name="person-outline"
                size={18}
                color="#444"
                style={styles.iconLeft}
              />
              <Text style={styles.resultText}>{filteredPeople[0]}</Text>
            </View>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          ))}
      </View>

      {/* Linked Document */}
      <View style={styles.section}>
        <Text style={styles.label}>Linked Document</Text>
        <View style={styles.searchContainer}>
          <Icon
            name="search-outline"
            size={20}
            color="#8F939E"
            style={styles.iconLeft}
          />
          <TextInput
            value={searchDocumentQuery}
            onChangeText={text => {
              setSearchDocumentQuery(text);
              setShowDocumentDropdown(text.trim().length > 1);
            }}
            placeholder="Search Document"
            placeholderTextColor="#8F939E"
            style={styles.input1}
          />
        </View>

        {showDocumentDropdown &&
          (displayedDocuments.length > 0 ? (
            <View style={styles.documentList}>
              {displayedDocuments.map((doc, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.documentItem,
                    selectedDocument === doc && styles.selectedDocumentItem,
                  ]}
                  onPress={() => {
                    setSelectedDocument(doc);
                    setSearchDocumentQuery(doc);
                    setShowDocumentDropdown(false);
                  }}>
                  <Icon
                    name="document-outline"
                    size={18}
                    color="#444"
                    style={styles.iconLeft}
                  />
                  <Text style={styles.documentText}>{doc}</Text>
                  {selectedDocument === doc && (
                    <Icon
                      name="checkmark-circle"
                      size={20}
                      color="green"
                      style={styles.checkIcon}
                    />
                  )}
                </TouchableOpacity>
              ))}
              {filteredDocument.length > 4 && (
                <View style={styles.moreIndicator}>
                  {/* <Text style={styles.moreText}>
                    +{filteredDocument.length - 4} more results
                  </Text> */}
                </View>
              )}
            </View>
          ) : (
            <Text style={styles.noResult}>No results found</Text>
          ))}
      </View>

      {/* Notes */}
      {/* <View style={styles.field}>
        <Text style={styles.label}>Narration/Notes</Text>
        <TextInput
          style={[styles.input, {height: 80}]}
          multiline
          placeholder="Enter Notes"
          placeholderTextColor="#8F939E"
        />
      </View> */}

      <DispatchInfo />

      {/* <View style={{marginTop:10}}>
        <AddProductSection stockButtonText="Add Dispatch Items ＋" />
      </View> */}

      <View style={{marginTop: 10}}>
        <AddDispatchSection stockButtonText="Add Dispatch Items ＋" />
      </View>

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
    marginTop: 10,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: Colors.white,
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
    borderBottomColor: Colors.border,
    borderBottomWidth: 1,
  },
  resultText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 10,
  },
  noResult: {
    marginTop: 10,
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
  field: {
    marginTop: 10,
    marginBottom: 16,
  },
  section: {
    marginTop: 12,
  },
  documentList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  selectedDocumentItem: {
    backgroundColor: '#f0f4ff',
  },
  documentText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  moreIndicator: {
    // paddingVertical: 8,
    // paddingHorizontal: 12,
    // backgroundColor: '#f8f9fa',
    // alignItems: 'center',
  },
  moreText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default DeliveryNoteInfo;
