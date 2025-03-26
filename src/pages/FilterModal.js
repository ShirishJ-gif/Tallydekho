import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  FlatList,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Checkbox} from 'react-native-paper';

const FilterModal = ({visible, onClose}) => {
  const [selectedDateRange, setSelectedDateRange] = useState('');
  const [selectedTransactionType, setSelectedTransactionType] = useState('');
  const [isInterestEnabled, setIsInterestEnabled] = useState(false);
  const [isDefault, setIsDefault] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isDateDropdownVisible, setDateDropdownVisible] = useState(false);
  const [isTransactionDropdownVisible, setTransactionDropdownVisible] =
    useState(false);

  const dateRanges = [
    'Last 7 Days',
    'Last 1 Month',
    'Last 3 Months',
    'Last 6 Months',
  ];

  const transactionTypes = ['Sales', 'Expenses', 'Payments'];

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Filter</Text>
            <TouchableOpacity onPress={onClose}>
              <MaterialIcons name="close" size={24} color="gray" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <MaterialIcons
              name="search"
              size={20}
              color="gray"
              style={styles.icon}
            />
            <TextInput
              style={styles.input}
              placeholder="Search by invoice or amounts"
              placeholderTextColor={'#838F9A'}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          <Text style={styles.label}>Date Range</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setDateDropdownVisible(true)}>
            <Text>{selectedDateRange || 'Select Date Range'}</Text>
          </TouchableOpacity>

          {isDateDropdownVisible && (
            <Modal transparent animationType="fade">
              <View style={styles.dropdownModal}>
                <FlatList
                  data={dateRanges}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedDateRange(item);
                        setDateDropdownVisible(false);
                      }}>
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
            </Modal>
          )}

          <Text style={styles.label}>Transaction Type</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setTransactionDropdownVisible(true)}>
            <Text>{selectedTransactionType || 'Select Transaction Type'}</Text>
          </TouchableOpacity>

          {isTransactionDropdownVisible && (
            <Modal transparent animationType="fade">
              <View style={styles.dropdownModal}>
                <FlatList
                  data={transactionTypes}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedTransactionType(item);
                        setTransactionDropdownVisible(false);
                      }}>
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
            </Modal>
          )}

          <Text style={styles.label}>Interest/Charges</Text>
          <View style={styles.switchContainer}>
            <Text style={styles.switchText}>View for interest or charges</Text>
            <Switch
              value={isInterestEnabled}
              onValueChange={setIsInterestEnabled}
              thumbColor={isInterestEnabled ? '#007AFF' : '#ccc'}
            />
          </View>

          <View style={styles.checkboxContainer}>
            <View style={styles.checkboxTextContainer}>
              <Checkbox
                status={isDefault ? 'checked' : 'unchecked'}
                onPress={() => setIsDefault(!isDefault)}
              />
              <Text style={styles.checkboxLabel}>Save as default</Text>
            </View>
            <TouchableOpacity style={styles.searchButton}>
              <Text style={styles.searchButtonText}>Search</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20, // Keep padding for modal content
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingHorizontal: 10, // Keep horizontal padding
    marginBottom: 15,
  },
  icon: {
    marginRight: 5,
  },
  input: {
    flex: 1,
    height: 40,
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 5,
  },
  dropdown: {
    backgroundColor: '#F0F0F0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  dropdownModal: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    position: 'absolute',
    top: '40%',
    left: '10%',
    right: '10%',
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  switchContainer: {
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f0eff4',
  },
  switchText:{
    marginLeft:10,
  },
  searchButton: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  searchButtonText: {
    color: '#07624C',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxContainer: {
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    borderWidth: 1,
    borderColor: '#f0eff4',
    paddingHorizontal: 10,
    justifyContent: 'space-between', // Space between checkbox+text and button
  },
  checkboxTextContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Align checkbox and text in the same row
  },
  checkboxLabel: {
    marginLeft: 5, // Space between checkbox and text
    fontSize: 16,
    color: '#000',
  },
});


export default FilterModal;
