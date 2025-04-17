// import React, {useState} from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Switch,
//   StyleSheet,
//   FlatList,
//   KeyboardAvoidingView
// } from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import {Checkbox} from 'react-native-paper';

// const FilterModal = ({visible, onClose}) => {
//   const [selectedDateRange, setSelectedDateRange] = useState('');
//   const [selectedTransactionType, setSelectedTransactionType] = useState('');
//   const [isInterestEnabled, setIsInterestEnabled] = useState(false);
//   const [isDefault, setIsDefault] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const [isDateDropdownVisible, setDateDropdownVisible] = useState(false);
//   const [isTransactionDropdownVisible, setTransactionDropdownVisible] =
//     useState(false);

//   const dateRanges = [
//     'Last 7 Days',
//     'Last 1 Month',
//     'Last 3 Months',
//     'Last 6 Months',
//   ];

//   const transactionTypes = ['Sales', 'Expenses', 'Payments'];

//   return (
//     <Modal transparent visible={visible} animationType="slide">
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.modalContainer}>
//         <View style={styles.modalContent}>
//           <View style={styles.header}>
//             <Text style={styles.headerTitle}>Filter</Text>
//             <TouchableOpacity onPress={onClose}>
//               <MaterialIcons name="close" size={24} color="gray" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.inputContainer}>
//             <MaterialIcons
//               name="search"
//               size={20}
//               color="gray"
//               style={styles.icon}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Search by invoice or amounts"
//               placeholderTextColor={'#838F9A'}
//               value={searchText}
//               onChangeText={setSearchText}
//             />
//           </View>

//           <Text style={styles.label}>Date Range</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setDateDropdownVisible(true)}>
//             <Text>{selectedDateRange || 'Select Date Range'}</Text>
//           </TouchableOpacity>

//           {isDateDropdownVisible && (
//             <Modal transparent animationType="fade">
//               <View style={styles.dropdownModal}>
//                 <FlatList
//                   removeClippedSubviews={false}
//                   data={dateRanges}
//                   renderItem={({item}) => (
//                     <TouchableOpacity
//                       style={styles.dropdownItem}
//                       onPress={() => {
//                         setSelectedDateRange(item);
//                         setDateDropdownVisible(false);
//                       }}>
//                       <Text>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                   keyExtractor={(item, index) => index.toString()}
//                 />
//               </View>
//             </Modal>
//           )}

//           <Text style={styles.label}>Transaction Type</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setTransactionDropdownVisible(true)}>
//             <Text>{selectedTransactionType || 'Select Transaction Type'}</Text>
//           </TouchableOpacity>

//           {isTransactionDropdownVisible && (
//             <Modal transparent animationType="fade">
//               <View style={styles.dropdownModal}>
//                 <FlatList
//                   removeClippedSubviews={false}
//                   data={transactionTypes}
//                   renderItem={({item}) => (
//                     <TouchableOpacity
//                       style={styles.dropdownItem}
//                       onPress={() => {
//                         setSelectedTransactionType(item);
//                         setTransactionDropdownVisible(false);
//                       }}>
//                       <Text>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                   keyExtractor={(item, index) => index.toString()}
//                 />
//               </View>
//             </Modal>
//           )}

//           <Text style={styles.label}>Interest/Charges</Text>
//           <View style={styles.switchContainer}>
//             <Text style={styles.switchText}>View for interest or charges</Text>
//             <Switch
//               value={isInterestEnabled}
//               onValueChange={setIsInterestEnabled}
//               thumbColor={isInterestEnabled ? '#007AFF' : '#ccc'}
//             />
//           </View>

//           <View style={styles.checkboxContainer}>
//             <View style={styles.checkboxTextContainer}>
//               <Checkbox
//                 status={isDefault ? 'checked' : 'unchecked'}
//                 onPress={() => setIsDefault(!isDefault)}
//               />
//               <Text style={styles.checkboxLabel}>Save as default</Text>
//             </View>
//             <TouchableOpacity style={styles.searchButton}>
//               <Text style={styles.searchButtonText}>Search</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </KeyboardAvoidingView>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalContainer: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     width: '90%',
//     backgroundColor: Colors.white,
//     borderRadius: 10,
//     padding: 20, // Keep padding for modal content
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F0F0F0',
//     borderRadius: 8,
//     paddingHorizontal: 10, // Keep horizontal padding
//     marginBottom: 15,
//   },
//   icon: {
//     marginRight: 5,
//   },
//   input: {
//     flex: 1,
//     height: 40,
//   },
//   label: {
//     fontSize: 14,
//     color: 'gray',
//     marginBottom: 5,
//   },
//   dropdown: {
//     backgroundColor: '#F0F0F0',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 15,
//   },
//   dropdownModal: {
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     padding: 10,
//     position: 'absolute',
//     top: '40%',
//     left: '10%',
//     right: '10%',
//   },
//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   switchContainer: {
//     paddingVertical: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   switchText:{
//     marginLeft:10,
//   },
//   searchButton: {
//     backgroundColor: Colors.white,
//     paddingVertical: 10,
//     paddingHorizontal: 10,
//     alignItems: 'center',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   searchButtonText: {
//     color: '#07624C',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   checkboxContainer: {
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F4F5FA',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     paddingHorizontal: 10,
//     justifyContent: 'space-between', // Space between checkbox+text and button
//   },
//   checkboxTextContainer: {
//     flexDirection: 'row',
//     alignItems: 'center', // Align checkbox and text in the same row
//   },
//   checkboxLabel: {
//     marginLeft: 5, // Space between checkbox and text
//     fontSize: 16,
//     color: Colors.black,
//   },
// });

// export default FilterModal;

// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   FlatList,
// } from 'react-native';
// import Modal from 'react-native-modal';
// import Icon from 'react-native-vector-icons/Feather';

// // Accept isFilterModalVisible and setFilterModalVisible as props
// const FilterModal = ({isFilterModalVisible, setFilterModalVisible}) => {
//   const [isDateRangeOpen, setDateRangeOpen] = useState(false);
//   const [isTransactionTypeOpen, setTransactionTypeOpen] = useState(false);
//   const [selectedDateRange, setSelectedDateRange] = useState(
//     'Filter by date range',
//   );
//   const [selectedTransactionType, setSelectedTransactionType] =
//     useState('Transaction Type');
//   const [minAmount, setMinAmount] = useState('');
//   const [maxAmount, setMaxAmount] = useState('');

//   // Sample data for dropdowns
//   const dateRanges = [
//     'Last 7 Days',
//     'Last 30 Days',
//     'Last 90 Days',
//     'Custom Range',
//   ];
//   const transactionTypes = ['All', 'Credit', 'Debit'];

//   const toggleModal = () => {
//     setFilterModalVisible(false); // Use the prop to close the modal
//   };

//   const handleDateRangeSelect = range => {
//     setSelectedDateRange(range);
//     setDateRangeOpen(false);
//   };

//   const handleTransactionTypeSelect = type => {
//     setSelectedTransactionType(type);
//     setTransactionTypeOpen(false);
//   };

//   return (
//     <Modal
//       isVisible={isFilterModalVisible} // Use the prop for visibility
//       onBackdropPress={toggleModal}
//       style={styles.modal}>
//       <View style={styles.modalContent}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.headerText}>Filter</Text>
//           <TouchableOpacity onPress={toggleModal}>
//             <Icon name="x" size={24} color="#333" />
//           </TouchableOpacity>
//         </View>

//         {/* Search Bar */}
//         <View style={styles.searchContainer}>
//           <Icon
//             name="search"
//             size={20}
//             color="#666"
//             style={styles.searchIcon}
//           />
//           <TextInput
//             placeholder="Search by invoice or amount"
//             style={styles.searchInput}
//           />
//         </View>

//         {/* Date Range Dropdown */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Date Range</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setDateRangeOpen(!isDateRangeOpen)}>
//             <Icon
//               name="calendar"
//               size={20}
//               color="#666"
//               style={styles.dropdownIcon}
//             />
//             <Text style={styles.dropdownText}>{selectedDateRange}</Text>
//             <Icon
//               name={isDateRangeOpen ? 'chevron-up' : 'chevron-down'}
//               size={20}
//               color="#666"
//             />
//           </TouchableOpacity>
//           {isDateRangeOpen && (
//             <FlatList
//               data={dateRanges}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => handleDateRangeSelect(item)}>
//                   <Text style={styles.dropdownItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               style={styles.dropdownList}
//             />
//           )}
//         </View>

//         {/* Transaction Type Dropdown */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Transaction Type</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setTransactionTypeOpen(!isTransactionTypeOpen)}>
//             <Icon
//               name="grid"
//               size={20}
//               color="#666"
//               style={styles.dropdownIcon}
//             />
//             <Text style={styles.dropdownText}>{selectedTransactionType}</Text>
//             <Icon
//               name={isTransactionTypeOpen ? 'chevron-up' : 'chevron-down'}
//               size={20}
//               color="#666"
//             />
//           </TouchableOpacity>
//           {isTransactionTypeOpen && (
//             <FlatList
//               data={transactionTypes}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => handleTransactionTypeSelect(item)}>
//                   <Text style={styles.dropdownItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               style={styles.dropdownList}
//             />
//           )}
//         </View>

//         {/* Amount Range */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Amount Range</Text>
//           <View style={styles.amountRangeContainer}>
//             <View style={styles.amountInputContainer}>
//               <Text style={styles.currencySymbol}>₹</Text>
//               <TextInput
//                 placeholder="Amount"
//                 value={minAmount}
//                 onChangeText={setMinAmount}
//                 style={styles.amountInput}
//                 keyboardType="numeric"
//               />
//             </View>
//             <View style={styles.amountInputContainer}>
//               <Text style={styles.currencySymbol}>₹</Text>
//               <TextInput
//                 placeholder="Amount"
//                 value={maxAmount}
//                 onChangeText={setMaxAmount}
//                 style={styles.amountInput}
//                 keyboardType="numeric"
//               />
//             </View>
//           </View>
//         </View>

//         {/* Footer Buttons */}
//         <View style={styles.footer}>
//           <TouchableOpacity style={styles.checkboxContainer}>
//             <View style={styles.checkbox} />
//             <Text style={styles.checkboxText}>Save as default</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.searchButton}>
//             <Text style={styles.searchButtonText}>Search</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modal: {
//     justifyContent: 'flex-end',
//     margin: 0,
//   },
//   modalContent: {
//     backgroundColor: Colors.white,
//     padding: 20,
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   headerText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginBottom: 20,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     height: 40,
//     color: '#333',
//   },
//   section: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 5,
//   },
//   dropdown: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 5,
//     padding: 10,
//   },
//   dropdownIcon: {
//     marginRight: 10,
//   },
//   dropdownText: {
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//   },
//   dropdownList: {
//     backgroundColor: Colors.white,
//     borderRadius: 5,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     marginTop: 5,
//     maxHeight: 150,
//   },
//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   dropdownItemText: {
//     fontSize: 16,
//     color: '#333',
//   },
//   amountRangeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   amountInputContainer: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 5,
//     paddingHorizontal: 10,
//     marginHorizontal: 5,
//   },
//   currencySymbol: {
//     fontSize: 16,
//     color: '#333',
//     marginRight: 5,
//   },
//   amountInput: {
//     flex: 1,
//     height: 40,
//     color: '#333',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   checkboxContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderWidth: 1,
//     borderColor: '#666',
//     borderRadius: 3,
//     marginRight: 5,
//   },
//   checkboxText: {
//     fontSize: 14,
//     color: '#333',
//   },
//   searchButton: {
//     backgroundColor: '#28a745',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//   },
//   searchButtonText: {
//     color: Colors.white,
//     fontSize: 16,
//   },
// });

// export default FilterModal;

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import Modal from 'react-native-modal';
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
      isVisible={isVisible}
      onBackdropPress={handleClose}
      style={styles.modal}>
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
            <Text style={styles.dropdownText}>{selectedDateRange}</Text>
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
            onPress={() => setTransactionTypeOpen(!isTransactionTypeOpen)}>
            <Icon
              name="grid"
              size={20}
              color="#666"
              style={styles.dropdownIcon}
            />
            <Text style={styles.dropdownText}>{selectedTransactionType}</Text>
            <Icon
              name={isTransactionTypeOpen ? 'chevron-up' : 'chevron-down'}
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
                placeholder="Amount"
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
                placeholder="Amount"
                value={maxAmount}
                onChangeText={setMaxAmount}
                style={styles.amountInput}
                keyboardType="numeric"
                placeholderTextColor={'#5D616C'}
              />
            </View>
          </View>
        </View>

        {/* Footer Buttons */}

        <View style={styles.footer}>
          <View style={styles.checkboxContainer}>
            <TouchableWithoutFeedback onPress={() => setChecked(!checked)}>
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
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: 20,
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
    marginBottom: 20,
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
    borderBottomColor: '#ddd',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
