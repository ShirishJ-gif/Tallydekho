// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   FlatList,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import Modal from 'react-native-modal';
// import Icon from 'react-native-vector-icons/Feather';
// import {Checkbox} from 'react-native-paper';
// import Colors from '../../utils/Colors';

// const FilterModalTwo = ({isVisible, setIsVisible, setFilterModalVisible}) => {
//   const [isDueDateOpen, setDueDateOpen] = useState(false);
//   const [isInvoiceAmountOpen, setInvoiceAmountOpen] = useState(false);
//   const [isPaymentStatusOpen, setPaymentStatusOpen] = useState(false);
//   const [selectedDueDate, setSelectedDueDate] = useState(
//     'Filter by date range',
//   );
//   const [checked, setChecked] = React.useState(false);
//   const [selectedInvoiceAmount, setSelectedInvoiceAmount] =
//     useState('Total amount');
//   const [selectedPaymentStatus, setSelectedPaymentStatus] =
//     useState('Select status');

//   const dueDates = [
//     'Last 7 Days',
//     'Last 30 Days',
//     'Last 90 Days',
//     'Custom Range',
//   ];
//   const invoiceAmounts = [
//     'Less than ₹10,000',
//     '₹10,000 - ₹50,000',
//     'More than ₹50,000',
//     'More than ₹100,000',
//   ];
//   const paymentStatuses = ['Paid', 'Unpaid', 'Partially Paid', 'Any Other'];

//   const toggleModal = () => {
//     setFilterModalVisible(false);
//   };

//   const handleDueDateSelect = date => {
//     setSelectedDueDate(date);
//     setDueDateOpen(false);
//   };

//   const handleInvoiceAmountSelect = amount => {
//     setSelectedInvoiceAmount(amount);
//     setInvoiceAmountOpen(false);
//   };

//   const handlePaymentStatusSelect = status => {
//     setSelectedPaymentStatus(status);
//     setPaymentStatusOpen(false);
//   };

//   return (
//     <Modal
//       isVisible={isVisible}
//       onBackdropPress={toggleModal}
//       style={styles.modal}>
//       <View style={styles.modalContent}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.headerText}>Filter</Text>
//           <TouchableOpacity onPress={() => setIsVisible(false)}>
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
//             placeholderTextColor={'#838F9A'}
//           />
//         </View>

//         {/* Due Date Dropdown */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Due date</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setDueDateOpen(!isDueDateOpen)}>
//             <Icon
//               name="calendar"
//               size={20}
//               color="#666"
//               style={styles.dropdownIcon}
//             />
//             <Text style={styles.dropdownText}>{selectedDueDate}</Text>
//             <Icon
//               name={isDueDateOpen ? 'chevron-up' : 'chevron-down'}
//               size={20}
//               color="#666"
//             />
//           </TouchableOpacity>
//           {isDueDateOpen && (
//             <FlatList
//               removeClippedSubviews={false}
//               data={dueDates}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => handleDueDateSelect(item)}>
//                   <Text style={styles.dropdownItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               style={styles.dropdownList}
//             />
//           )}
//         </View>

//         {/* Invoice Amount Dropdown */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Invoice amount</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setInvoiceAmountOpen(!isInvoiceAmountOpen)}>
//             {/* <Icon
//               name="arrow-down"
//               size={20}
//               color="#666"
//               style={styles.dropdownIcon}
//             /> */}
//             <Text style={styles.currencySymbol}> ₹ </Text>
//             <Text style={styles.dropdownText}>{selectedInvoiceAmount}</Text>
//             <Icon
//               name={isInvoiceAmountOpen ? 'chevron-up' : 'chevron-down'}
//               size={20}
//               color="#666"
//             />
//           </TouchableOpacity>
//           {isInvoiceAmountOpen && (
//             <FlatList
//               data={invoiceAmounts}
//               removeClippedSubviews={false}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => handleInvoiceAmountSelect(item)}>
//                   <Text style={styles.dropdownItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               style={styles.dropdownList}
//             />
//           )}
//         </View>

//         {/* Payment Status Dropdown */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Payment status</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => setPaymentStatusOpen(!isPaymentStatusOpen)}>
//             <Icon
//               name="toggle-right"
//               size={20}
//               color="#666"
//               style={styles.dropdownIcon}
//             />
//             <Text style={styles.dropdownText}>{selectedPaymentStatus}</Text>
//             <Icon
//               name={isPaymentStatusOpen ? 'chevron-up' : 'chevron-down'}
//               size={20}
//               color="#666"
//             />
//           </TouchableOpacity>
//           {isPaymentStatusOpen && (
//             <FlatList
//               data={paymentStatuses}
//               removeClippedSubviews={false}
//               keyExtractor={item => item}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => handlePaymentStatusSelect(item)}>
//                   <Text style={styles.dropdownItemText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//               style={styles.dropdownList}
//             />
//           )}
//         </View>

//         {/* Footer Buttons */}
//         <View style={styles.footer}>
//           <View style={styles.checkboxContainer}>
//             <TouchableWithoutFeedback onPress={() => setChecked(!checked)}>
//               <View>
//                 <Checkbox
//                   status={checked ? 'checked' : 'unchecked'}
//                   color={checked ? '#2E7D32' : Colors.black}
//                   uncheckedColor="#000"
//                 />
//               </View>
//             </TouchableWithoutFeedback>
//             <Text style={styles.checkboxText}>Save as default</Text>
//           </View>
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
//     backgroundColor: '#F4F5FA',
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
//     backgroundColor: Colors.white,
//     borderRadius: 5,
//     padding: 10,
//     borderWidth: 1,
//     borderColor: Colors.border,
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
//     borderColor: '#F0EFF4',
//     marginTop: 5,
//     maxHeight: 250,
//   },
//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0EFF4',
//   },
//   dropdownItemText: {
//     fontSize: 16,
//     color: '#333',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   currencySymbol: {
//     fontSize: 24,
//     color: '#6F7C97',
//     marginRight: 5,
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
//     backgroundColor: Colors.white,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 5,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   searchButtonText: {
//     color: '#07624C',
//     fontSize: 16,
//   },
// });

// export default FilterModalTwo;

//Using Simple modal above is modal from react native modal package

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
  Pressable,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Checkbox} from 'react-native-paper';
import Colors from '../../utils/Colors';

const screenHeight = Dimensions.get('window').height;

const FilterModalTwo = ({isVisible, setIsVisible}) => {
  const [isDueDateOpen, setDueDateOpen] = useState(false);
  const [isInvoiceAmountOpen, setInvoiceAmountOpen] = useState(false);
  const [isPaymentStatusOpen, setPaymentStatusOpen] = useState(false);
  const [selectedDueDate, setSelectedDueDate] = useState(
    'Filter by date range',
  );
  const [checked, setChecked] = useState(false);
  const [selectedInvoiceAmount, setSelectedInvoiceAmount] =
    useState('Total amount');
  const [selectedPaymentStatus, setSelectedPaymentStatus] =
    useState('Select status');

  const dueDates = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 90 Days',
    'Custom Range',
  ];
  const invoiceAmounts = [
    'Less than ₹10,000',
    '₹10,000 - ₹50,000',
    'More than ₹50,000',
    'More than ₹100,000',
  ];
  const paymentStatuses = ['Paid', 'Unpaid', 'Partially Paid', 'Any Other'];

  const handleDueDateSelect = date => {
    setSelectedDueDate(date);
    setDueDateOpen(false);
  };

  const handleInvoiceAmountSelect = amount => {
    setSelectedInvoiceAmount(amount);
    setInvoiceAmountOpen(false);
  };

  const handlePaymentStatusSelect = status => {
    setSelectedPaymentStatus(status);
    setPaymentStatusOpen(false);
  };

  return (
    <Modal visible={isVisible} animationType="slide" transparent>
      <Pressable style={styles.backdrop} onPress={() => setIsVisible(false)} />

      <View style={styles.modalContent}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 20}}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerText}>Filter</Text>
            <TouchableOpacity onPress={() => setIsVisible(false)}>
              <Icon name="x" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Search */}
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
              placeholderTextColor={'#838F9A'}
            />
          </View>

          {/* Dropdowns */}
          {[
            {
              title: 'Due date',
              isOpen: isDueDateOpen,
              setOpen: setDueDateOpen,
              selected: selectedDueDate,
              items: dueDates,
              onSelect: handleDueDateSelect,
              icon: 'calendar',
            },
            {
              title: 'Invoice amount',
              isOpen: isInvoiceAmountOpen,
              setOpen: setInvoiceAmountOpen,
              selected: selectedInvoiceAmount,
              items: invoiceAmounts,
              onSelect: handleInvoiceAmountSelect,
              icon: 'credit-card',
            },
            {
              title: 'Payment status',
              isOpen: isPaymentStatusOpen,
              setOpen: setPaymentStatusOpen,
              selected: selectedPaymentStatus,
              items: paymentStatuses,
              onSelect: handlePaymentStatusSelect,
              icon: 'toggle-right',
            },
          ].map((section, index) => (
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => section.setOpen(!section.isOpen)}>
                <Icon name={section.icon} size={20} color="#666" />
                <Text style={styles.dropdownText}>{section.selected}</Text>
                <Icon
                  name={section.isOpen ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#666"
                />
              </TouchableOpacity>
              {section.isOpen && (
                <FlatList
                  data={section.items}
                  removeClippedSubviews={false}
                  scrollEnabled={false}
                  keyExtractor={item => item}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={styles.dropdownItem}
                      onPress={() => section.onSelect(item)}>
                      <Text style={styles.dropdownItemText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                  style={styles.dropdownList}
                />
              )}
            </View>
          ))}

          {/* Footer */}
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
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#00000099',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: screenHeight * 0.85,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
    paddingHorizontal: 10,
    borderRadius: 8,
    marginVertical: 4,
    paddingVertical: 6,
  },
  searchIcon: {marginRight: 8},
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
  },
  section: {marginVertical: 10},
  sectionTitle: {fontSize: 14, color: '#666', marginBottom: 5},
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 5,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownText: {flex: 1, marginLeft: 8, color: '#333'},
  dropdownItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF4',
    padding: 10,
  },
  dropdownItemText: {fontSize: 16},
  dropdownList: {
    backgroundColor: Colors.white,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    marginTop: 5,
    maxHeight: 250,
  },
  footer: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F4F5FA',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checkboxContainer: {flexDirection: 'row', alignItems: 'center'},
  checkboxText: {
    fontSize: 14,
    color: '#333',
  },
  searchButton: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchButtonText: {
    color: '#07624C',
    fontSize: 16,
  },
});

export default FilterModalTwo;
