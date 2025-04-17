// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   StyleSheet,
// } from 'react-native';
// import {RadioButton} from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Feather from 'react-native-vector-icons/Feather';

// const PartyInformation = () => {
//   const [entryMode, setEntryMode] = useState('Regular');
//   const [selectedCustomer, setSelectedCustomer] = useState('John Doe');

//   return (
//     <View style={styles.card}>
//       <Text style={styles.sectionTitle}>Party Information</Text>
//       <Text style={styles.sectionsubTitle}>Entry mode</Text>

//       {/* Entry Mode Selection */}
//       <View style={styles.entryModeContainer}>
//         {['Regular', 'Optional'].map(mode => (
//           <TouchableOpacity
//             key={mode}
//             style={[
//               styles.entryMode,
//               entryMode === mode && styles.selectedMode,
//             ]}
//             onPress={() => setEntryMode(mode)}>
//             <RadioButton
//               value={mode}
//               color="#16C47F"
//               status={entryMode === mode ? 'checked' : 'unchecked'}
//               onPress={() => setEntryMode(mode)}
//             />
//             <Text style={styles.entryModeText}>{mode}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//       <View>
//         <Text style={styles.name}>Customer Name</Text>
//       </View>
//       {/* Customer Name Dropdown */}
//       <TouchableOpacity style={styles.dropdown}>
//         <Text style={styles.selectedCustomer}>{selectedCustomer}</Text>
//         <Feather name="chevron-down" size={24} color="#8F939E" />
//       </TouchableOpacity>
//       <View>
//         <Text style={styles.name}>Sales Ledger</Text>
//       </View>
//       <TouchableOpacity style={styles.dropdown}>
//         <Text style={styles.selectedCustomer}>{selectedCustomer}</Text>
//         <Feather name="chevron-down" size={24} color="#8F939E" />
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: Colors.white,
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 15,
//   },
//   name: {
//     color: Colors.secondaryText,
//     marginTop: 5,
//     marginBottom: 5,
//     fontSize: 12,
//   },
//   sectionTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 10},
//   sectionsubTitle: {marginBottom: 10, fontSize: 12, color: Colors.secondaryText},
//   entryModeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   entryMode: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 10,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 5,
//     width: '48%',
//   },
//   selectedCustomer: {
//     color: Colors.secondaryText,
//   },
//   selectedMode: {borderColor: Colors.border, backgroundColor: Colors.white},
//   entryModeText: {marginLeft: 5, fontSize: 14},
//   dropdown: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 10,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 5,
//     marginBottom: 10,
//   },
// });

// export default PartyInformation;

import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  StyleSheet,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Colors from '../../utils/Colors';

const allCustomers = ['John Doe', 'John Doeloe', 'John Doemastik'];

const PartyInformation = () => {
  const [entryMode, setEntryMode] = useState('Regular');
  const [selectedCustomer, setSelectedCustomer] = useState('John Doe');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState(allCustomers);

  const handleSearch = query => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setCustomers(allCustomers);
    } else {
      setCustomers(
        allCustomers.filter(name =>
          name.toLowerCase().includes(query.toLowerCase()),
        ),
      );
    }
  };

  const handleAddNewCustomer = () => {
    if (searchQuery.trim() && !allCustomers.includes(searchQuery.trim())) {
      allCustomers.push(searchQuery.trim());
      setCustomers(allCustomers);
      setSelectedCustomer(searchQuery.trim());
      setSearchQuery('');
    }
    setDropdownVisible(false);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Party Information</Text>
      <Text style={styles.sectionsubTitle}>Entry mode</Text>

      {/* Entry Mode Selection */}
      <View style={styles.entryModeContainer}>
        {['Regular', 'Optional'].map(mode => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.entryMode,
              entryMode === mode && styles.selectedMode,
            ]}
            onPress={() => setEntryMode(mode)}>
            <RadioButton
              value={mode}
              color="#16C47F"
              status={entryMode === mode ? 'checked' : 'unchecked'}
              onPress={() => setEntryMode(mode)}
            />
            <Text style={styles.entryModeText}>{mode}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.name}>Customer Name</Text>

      {/* Customer Name Dropdown */}
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => {
          if (dropdownVisible) {
            setSearchQuery('');
            setCustomers(allCustomers);
          }
          setDropdownVisible(!dropdownVisible);
        }}>
        <View style={styles.selectedCustomerContainer}>
          {/* <Feather
            name="users"
            size={20}
            color="#8F939E"
            style={styles.userIcon}
          /> */}
          <Text style={styles.selectedCustomer}>{selectedCustomer}</Text>
        </View>
        <Feather name="chevron-down" size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* Dropdown List with Search */}
      {dropdownVisible && (
        <View style={styles.dropdownContainer}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather
              name="search"
              size={18}
              color="#8F939E"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchBar}
              placeholder="Search for parties"
              placeholderTextColor="#8F939E"
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>

          {/* Add New Customer Button */}
          <TouchableOpacity
            style={styles.addNewCustomer}
            onPress={handleAddNewCustomer}>
            <AntDesign name="plus" size={18} color="#898E9A" />
            <Text style={styles.addNewCustomerText}>Add New Customer</Text>
          </TouchableOpacity>

          {/* Customer List */}
          <FlatList
            scrollEnabled={false}
            data={customers}
            keyExtractor={item => item}
            removeClippedSubviews={false}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedCustomer(item);
                  setDropdownVisible(false);
                }}>
                <View style={styles.dropdownItemContainer}>
                  <Feather
                    name="users"
                    size={20}
                    color="#8F939E"
                    style={styles.userIcon}
                  />
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
      <View>
        <Text style={styles.name}>Sales Ledger</Text>
      </View>
      <TouchableOpacity style={styles.dropdown}>
        <Text style={styles.selectedCustomer}>{selectedCustomer}</Text>
        <Feather name="chevron-down" size={24} color="#8F939E" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  name: {
    color: Colors.secondaryText,
    marginTop: 5,
    marginBottom: 5,
    fontSize: 12,
  },
  sectionTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 10},
  sectionsubTitle: {
    marginBottom: 10,
    fontSize: 12,
    color: Colors.secondaryText,
  },
  entryModeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  entryMode: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    width: '48%',
  },
  selectedMode: {borderColor: Colors.border, backgroundColor: Colors.white},
  entryModeText: {marginLeft: 5, fontSize: 14},
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    marginBottom: 10,
  },
  selectedCustomer: {
    color: Colors.secondaryText,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchBar: {
    flex: 1,
    color: Colors.black,
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 5,
    backgroundColor: Colors.white,
    marginBottom: 10,
    paddingBottom: 5,
  },
  searchBar: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    color: Colors.black,
  },
  addNewCustomer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    // borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  addNewCustomerText: {
    color: Colors.secondaryText,
    marginLeft: 15,
  },
  dropdownItem: {
    padding: 10,
    borderBottomColor: Colors.border,
  },
  selectedCustomerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userIcon: {
    marginRight: 8,
  },
  dropdownItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    color: Colors.black,
  },
});

export default PartyInformation;
