// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import CustomSwitch from '../common/CustomSwitch';
// import Colors from '../../utils/Colors';

// const EntryType = ({
//   heading = 'Party Information',
//   showHeading = true,

//   showEntryMode = true,
//   entryLabel = 'Type',
//   entrySubLabel = 'Optional (default)',

//   showCustomerDropdown = true,
//   subHeading = 'Customer Name',
//   customerList = [],
//   onCustomerSelect,

//   showAddNew = true,
//   onAddNewCustomer,
// }) => {
//   const [dropdownVisible, setDropdownVisible] = useState(false);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);
//   const [search, setSearch] = useState('');

//   const toggleDropdown = () => setDropdownVisible(!dropdownVisible);
//   const handleSelect = name => {
//     setSelectedCustomer(name);
//     setSearch('');
//     setDropdownVisible(false);
//     onCustomerSelect?.(name);
//   };
//   const handleRemove = () => setSelectedCustomer(null);

//   const filteredCustomers = customerList.filter(c =>
//     c.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <View style={styles.container}>
//       {showHeading && <Text style={styles.heading}>{heading}</Text>}

//       {showEntryMode && (
//         <>
//           <Text style={styles.subHeading}>Entry Mode</Text>
//           <View style={styles.entryRow}>
//             <Text style={styles.entryLabel}>{entryLabel}</Text>
//             <View style={styles.switchGroup}>
//               <Text style={styles.optionalText}>{entrySubLabel}</Text>
//               <CustomSwitch />
//             </View>
//           </View>
//         </>
//       )}

//       {showCustomerDropdown && (
//         <>
//           <Text style={styles.subHeading}>{subHeading}</Text>
//           <View style={styles.addCustomerBox}>
//             <View style={styles.customerBoxContent}>
//               {selectedCustomer ? (
//                 <View style={styles.chip}>
//                   <Text>{selectedCustomer}</Text>
//                   <TouchableOpacity onPress={handleRemove}>
//                     <Ionicons name="close" size={14} style={{marginLeft: 4}} />
//                   </TouchableOpacity>
//                 </View>
//               ) : (
//                 <Text style={{color: '#666', flex: 1}}>Select Customer</Text>
//               )}
//               <TouchableOpacity onPress={toggleDropdown}>
//                 <Ionicons
//                   name={dropdownVisible ? 'chevron-up' : 'chevron-down'}
//                   size={20}
//                   color={Colors.IconColor}
//                   style={{marginLeft: 8}}
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>

//           {dropdownVisible && (
//             <View style={styles.dropdown}>
//               <View style={styles.searchBox}>
//                 <Ionicons
//                   name="search"
//                   size={18}
//                   color="#8F939E"
//                   style={{marginRight: 6}}
//                 />
//                 <TextInput
//                   placeholder="Search for parties..."
//                   style={styles.input}
//                   value={search}
//                   onChangeText={setSearch}
//                   placeholderTextColor={Colors.secondaryText}
//                 />
//               </View>

//               <View style={styles.dropdownListSection}>
//                 {showAddNew && (
//                   <TouchableOpacity
//                     style={styles.addNew}
//                     onPress={onAddNewCustomer}>
//                     <Ionicons name="add" size={22} color={Colors.IconColor} />
//                     <Text style={styles.addNewText}>Add New Customer</Text>
//                   </TouchableOpacity>
//                 )}
//                 <FlatList
//                   data={filteredCustomers}
//                   keyExtractor={item => item}
//                   removeClippedSubviews={false}
//                   scrollEnabled={false}
//                   renderItem={({item}) => (
//                     <TouchableOpacity
//                       style={styles.customerItem}
//                       onPress={() => handleSelect(item)}>
//                       <Ionicons name="person" size={20} />
//                       <Text style={styles.customerText}>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//               </View>
//             </View>
//           )}
//         </>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 12,
//     backgroundColor: Colors.white,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   heading: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: Colors.primaryTitle,
//     marginBottom: 12,
//   },
//   subHeading: {
//     fontWeight: '500',
//     marginBottom: 6,
//     color: Colors.secondaryText,
//     fontSize: 12,
//   },
//   customerBoxContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   entryRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//     padding: 8,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//   },
//   entryLabel: {
//     flex: 1,
//     color: Colors.primaryTitle,
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   switchBox: {
//     flex: 1,
//     alignItems: 'flex-end',
//   },
//   searchBox: {
//     borderRadius: 10,
//     marginTop: 4,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F7F9FB',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     paddingHorizontal: 8,
//     marginLeft: 4,
//     marginRight: 4,
//   },
//   addCustomerBox: {
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 6,
//     padding: 8,
//     width: '100%',
//     backgroundColor: Colors.white,
//   },
//   chip: {
//     flexDirection: 'row',
//     backgroundColor: '#F0F2F9',
//     borderRadius: 20,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//   },
//   dropdownListSection: {
//     backgroundColor: Colors.white,
//     padding: 8,
//   },
//   dropdownToggle: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   dropdown: {
//     marginTop: 12,
//     borderRadius: 8,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   input: {
//     flex: 1,
//     height: 40,
//     fontSize: 14,
//     color: Colors.black,
//   },
//   addNew: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 8,
//     borderRadius: 6,
//   },
//   addNewText: {
//     marginLeft: 6,
//     color: Colors.secondaryText,
//   },
//   customerItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 6,
//   },
//   customerText: {
//     marginLeft: 8,
//   },
//   switchGroup: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   optionalText: {
//     color: Colors.secondaryText,
//     fontSize: 14,
//     marginRight: 4,
//   },
// });

// export default EntryType;

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import CustomSwitch from '../common/CustomSwitch';
import Colors from '../../utils/Colors';
import CustomDatePicker from '../Sales-purchaseInvoice/CustomDatePicker';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import CustomModal from '../../pages/Filter/DummyModal';

const EntryType = ({
  labelOne = '',
  labelTwo = '',
  labelThree = '',
  labelFour = '',
  labelFive = '',
  labelSix = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [returnItemsModalVisible, setReturnItemsModalVisible] = useState(false);

  const dummyUsers = [
    'Priya Soni',
    'Neha Agarwal',
    'Sneha Verma',
    'Divya Singh',
    'Ankit Chauhan',
    'Pooja Bhatia',
    'Vikram Joshi',
    'Saurabh Saxena',
    'Isha Malhotra',
    'Arjun Kapoor',
    'Tanya Desai',
    'Ritika Jain',
    'Nikhil Bhatt',
    'Kavya Rao',
  ];

  const filteredUsers = dummyUsers.filter(user =>
    user.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleUserSelect = user => {
    setSelectedUser(user);
    setSearchQuery('');
    setIsSearchActive(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Entry Type</Text>
        <CustomSwitch />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelOne}</Text>
        <TextInput
          style={styles.input}
          placeholder="DN-00045"
          placeholderTextColor={'#8f939E'}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelTwo}</Text>
        <CustomDatePicker />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelThree || 'Customer Name'}</Text>
        {isSearchActive ? (
          <>
            <View style={styles.searchBox}>
              <Icon
                name="search"
                size={16}
                color="#8F939E"
                style={{marginRight: 8}}
              />
              <TextInput
                placeholder="Search Customer"
                placeholderTextColor={Colors.secondaryText}
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={{flex: 1, color: '#000'}}
                autoFocus
              />
            </View>
            <View style={styles.userListContainer}>
              <ScrollView nestedScrollEnabled>
                {filteredUsers.map((user, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.userItem}
                    onPress={() => handleUserSelect(user)}>
                    <Text style={styles.userText}>{user}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </>
        ) : (
          <View style={styles.searchBox}>
            <TouchableOpacity
              style={styles.searchArea}
              onPress={() => setIsSearchActive(true)}>
              <Icon
                name="search"
                size={16}
                color="#8F939E"
                style={{marginRight: 8}}
              />
              <Text style={styles.searchText}>
                {selectedUser || 'Search Customer'}
              </Text>
            </TouchableOpacity>

            <View style={styles.verticalDivider} />

            <TouchableOpacity onPress={() => setCustomerModalVisible(true)}>
              <MaterialCommunityIcons
                name="account-plus-outline"
                size={22}
                color="#8F939E"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelFour}</Text>
        <CustomDatePicker />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelFive}</Text>
        <TextInput
          style={styles.input}
          placeholder="Tracking No."
          placeholderTextColor={'#8f939E'}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{labelSix}</Text>
        <TextInput
          style={[styles.input, {height: 80}]}
          multiline
          placeholder="Enter Notes"
          placeholderTextColor={'#8F939E'}
        />
      </View>

      {/* Add Return Items Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setReturnItemsModalVisible(true)}>
        <Text style={styles.addButtonText}>Add Return Items +</Text>
      </TouchableOpacity>

      {/* <CustomModal
        visible={customerModalVisible}
        onClose={() => setCustomerModalVisible(false)}
        title="Add New Customer">
        <Text>This is dummy content for adding a customer.</Text>
      </CustomModal> */}

      <CustomModal
        visible={returnItemsModalVisible}
        onClose={() => setReturnItemsModalVisible(false)}
        title="Add Return Items">
        <Text>This is dummy content for return items.</Text>
      </CustomModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
  },
  userItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    borderRadius: 4,
    marginTop: 4,
  },

  userText: {
    color: '#333',
  },

  field: {
    marginBottom: 12,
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
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    justifyContent: 'space-between',
  },

  searchArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  verticalDivider: {
    width: 1,
    height: 18,
    backgroundColor: Colors.border,
    marginHorizontal: 10,
  },

  searchText: {
    color: '#999',
  },
  userListContainer: {
    maxHeight: 140, // Adjust as needed

    borderRadius: 6,
    marginTop: 4,
  },

  addButton: {
    backgroundColor: '#F7F9FC',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  addButtonText: {
    color: '#111',
    fontWeight: '400',
  },
 
});

export default EntryType;
