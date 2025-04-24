import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TouchableWithoutFeedback,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Checkbox} from 'react-native-paper';
import Colors from '../../utils/Colors';

const FilterModal = ({isVisible, setIsVisible}) => {
  const [isDateRangeOpen, setDateRangeOpen] = useState(false);
  const [isTransactionTypeOpen, setTransactionTypeOpen] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState(
    'Filter by date range',
  );
  const [checked, setChecked] = React.useState(false);

  const [selectedTransactionType, setSelectedTransactionType] =
    useState('Transaction Type');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');

  const dateRanges = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 90 Days',
    'Custom Range',
  ];
  const transactionTypes = ['All', 'Credit', 'Debit'];

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleDateRangeSelect = range => {
    setSelectedDateRange(range);
    setDateRangeOpen(false);
  };

  const handleTransactionTypeSelect = type => {
    setSelectedTransactionType(type);
    setTransactionTypeOpen(false);
  };

  const handleClose = () => {
    setTimeout(() => {
      setIsVisible(false);
    }, 50000); // Small delay to prevent flickering
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setIsVisible(false)}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View style={{padding: 12}}>
                <View style={styles.modalContent}>
                  <View style={styles.header}>
                    <Text style={styles.headerText}>Filter</Text>
                    <TouchableOpacity onPress={() => setIsVisible(false)}>
                      <Icon name="x" size={24} color="#333" />
                    </TouchableOpacity>
                  </View>
                  {/* Search Bar */}
                  <View style={styles.searchContainer}>
                    <Icon
                      name="search"
                      size={20}
                      color="#666"
                      style={styles.searchIcon}
                    />
                    <TextInput
                      placeholder="Search by invoice or amount"
                      style={styles.searchInput}
                      placeholderTextColor={'#5D616C'}
                    />
                  </View>

                  {/* Date Range Dropdown */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Date Range</Text>
                    <TouchableOpacity
                      style={styles.dropdown}
                      onPress={() => setDateRangeOpen(!isDateRangeOpen)}>
                      <Icon
                        name="calendar"
                        size={20}
                        color="#666"
                        style={styles.dropdownIcon}
                      />
                      <Text style={styles.dropdownText}>
                        {selectedDateRange}
                      </Text>
                      <Icon
                        name={isDateRangeOpen ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color="#666"
                      />
                    </TouchableOpacity>
                    {isDateRangeOpen && (
                      <FlatList
                        removeClippedSubviews={false}
                        data={dateRanges}
                        keyExtractor={item => item}
                        renderItem={({item}) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleDateRangeSelect(item)}>
                            <Text style={styles.dropdownItemText}>{item}</Text>
                          </TouchableOpacity>
                        )}
                        style={styles.dropdownList}
                      />
                    )}
                  </View>

                  {/* Transaction Type Dropdown */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Transaction Type</Text>
                    <TouchableOpacity
                      style={styles.dropdown}
                      onPress={() =>
                        setTransactionTypeOpen(!isTransactionTypeOpen)
                      }>
                      <Icon
                        name="grid"
                        size={20}
                        color="#666"
                        style={styles.dropdownIcon}
                      />
                      <Text style={styles.dropdownText}>
                        {selectedTransactionType}
                      </Text>
                      <Icon
                        name={
                          isTransactionTypeOpen ? 'chevron-up' : 'chevron-down'
                        }
                        size={20}
                        color="#666"
                      />
                    </TouchableOpacity>
                    {isTransactionTypeOpen && (
                      <FlatList
                        data={transactionTypes}
                        removeClippedSubviews={false}
                        keyExtractor={item => item}
                        renderItem={({item}) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleTransactionTypeSelect(item)}>
                            <Text style={styles.dropdownItemText}>{item}</Text>
                          </TouchableOpacity>
                        )}
                        style={styles.dropdownList}
                      />
                    )}
                  </View>

                  {/* Amount Range */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Amount Range</Text>
                    <View style={styles.amountRangeContainer}>
                      <View style={styles.amountInputContainer}>
                        <Text style={styles.currencySymbol}>₹</Text>
                        <TextInput
                          placeholder="From Amount"
                          value={minAmount}
                          onChangeText={setMinAmount}
                          style={styles.amountInput}
                          keyboardType="numeric"
                          placeholderTextColor={'#5D616C'}
                        />
                      </View>
                      <View style={styles.amountInputContainer}>
                        <Text style={styles.currencySymbol}>₹</Text>
                        <TextInput
                          placeholder=" To Amount"
                          value={maxAmount}
                          onChangeText={setMaxAmount}
                          style={styles.amountInput}
                          keyboardType="numeric"
                          placeholderTextColor={'#5D616C'}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </View>
              {/* Footer Buttons */}

              <View style={styles.footer}>
                <View style={styles.checkboxContainer}>
                  <TouchableWithoutFeedback
                    onPress={() => setChecked(!checked)}>
                    <View>
                      <Checkbox
                        status={checked ? 'checked' : 'unchecked'}
                        color={checked ? '#2E7D32' : Colors.black}
                        uncheckedColor="#000"
                      />
                    </View>
                  </TouchableWithoutFeedback>
                  <Text style={styles.checkboxText}>Save as default</Text>
                </View>

                <TouchableOpacity style={styles.searchButton}>
                  <Text style={styles.searchButtonText}>Search</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%', // prevents it from going full screen
    overflow: 'hidden',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: '#333',
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    padding: 10,
  },
  dropdownIcon: {
    marginRight: 10,
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: '#5D616C',
  },
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    marginTop: 5,
    maxHeight: 250,
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
  },
  amountRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amountInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginHorizontal: 5,
  },
  currencySymbol: {
    fontSize: 24,
    color: '#6F7C97',
    marginRight: 5,
  },
  amountInput: {
    flex: 1,
    height: 40,
    color: '#6F7C97',
  },
  footer: {
    padding: 10,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 3,
    marginRight: 5,
  },
  checkboxText: {
    fontSize: 14,
    color: '#333',
  },
  searchButton: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  searchButtonText: {
    color: '#07624C',
    fontSize: 16,
  },
});

export default FilterModal;
