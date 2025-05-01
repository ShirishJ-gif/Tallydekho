// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   ScrollView,
//   Modal,
//   Switch,
//   StyleSheet,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { RadioButton, Button } from 'react-native-paper';

// const DropdownButton = ({ title, icon }) => {
//   return (
//     <TouchableOpacity style={styles.dropdownButton}>
//       <View style={styles.dropdownContent}>
//         {icon && <Ionicons name={icon} size={18} color="#A0A3B1" style={styles.icon} />}
//         <Text style={styles.dropdownText}>{title}</Text>
//       </View>
//       <Ionicons name="chevron-down" size={16} color="#A0A3B1" />
//     </TouchableOpacity>
//   );
// };

// const FilterScreen = ({ visible, onClose }) => {
//   const [selectedStock, setSelectedStock] = useState('yes');
//   const [saveAsDefault, setSaveAsDefault] = useState(false);

//   return (
//     <Modal visible={visible} animationType="slide">
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.headerText}>Filter</Text>
//           <TouchableOpacity onPress={onClose}>
//             <Ionicons name="close" size={24} color="#A0A3B1" />
//           </TouchableOpacity>
//         </View>

//         {/* Search Bar */}
//         <View style={styles.searchBar}>
//           <Ionicons name="search" size={18} color="#A0A3B1" />
//           <TextInput placeholder="Search by invoice or amounts" placeholderTextColor="black" style={styles.searchInput} />
//         </View>

//         {/* Scrollable Filter Options */}
//         <ScrollView style={styles.scrollView}>
//           {['Category', 'Warehouse Location', 'Low Stock', 'Aged Inventory', 'Fast-Moving Items', 'Vendor-Wise Filter'].map((item, index) => (
//             <View key={index}>
//               <Text style={styles.label}>{item}</Text>
//               <DropdownButton title={item} icon={item === 'Warehouse Location' ? 'location-outline' : null} />
//             </View>
//           ))}

//           {/* No Stock Selection */}
//           <Text style={styles.label}>No Stock</Text>
//           <View style={styles.radioContainer}>
//             <RadioButton.Group onValueChange={value => setSelectedStock(value)} value={selectedStock}>
//               <View style={styles.radioButtonRow}>
//                 <RadioButton value="yes" color="green" />
//                 <Text>Yes</Text>
//               </View>
//               <View style={styles.radioButtonRow}>
//                 <RadioButton value="no" color="gray" />
//                 <Text>No</Text>
//               </View>
//             </RadioButton.Group>
//           </View>
//         </ScrollView>

//         {/* Save as Default Toggle & Search Button */}
//         <View style={styles.footer}>
//           <View style={styles.switchContainer}>
//             <Switch value={saveAsDefault} onValueChange={setSaveAsDefault} />
//             <Text style={styles.switchText}>Save as default</Text>
//           </View>
//           <Button mode="contained" onPress={onClose} style={styles.searchButton}>
//             Search
//           </Button>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: Colors.white,
//     borderRadius: 12,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   headerText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   searchBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F4F5F7',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     marginVertical: 12,
//   },
//   searchInput: {
//     flex: 1,
//     marginLeft: 8,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 6,
//   },
//   dropdownButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 15,
//     paddingVertical: 12,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#E0E0E0',
//     backgroundColor: '#F8F8F8',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   dropdownContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   dropdownText: {
//     color: '#A0A3B1',
//   },
//   icon: {
//     marginRight: 8,
//   },
//   radioContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   radioButtonRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   footer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 10,
//     borderTopWidth: 1,
//     borderColor: '#E0E0E0',
//   },
//   switchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   switchText: {
//     marginLeft: 8,
//   },
//   searchButton: {
//     borderRadius: 8,
//   },
// });

// export default FilterScreen;

import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  Switch,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RadioButton} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const DropdownButton = ({title, icon}) => {
  return (
    <TouchableOpacity style={styles.dropdownButton}>
      <View style={styles.dropdownContent}>
        {icon && (
          <Ionicons name={icon} size={18} color="#A0A3B1" style={styles.icon} />
        )}
        <Text style={styles.dropdownText}>{title}</Text>
      </View>
      <Ionicons name="chevron-down" size={16} color="#A0A3B1" />
    </TouchableOpacity>
  );
};

const FilterScreen = ({visible, onClose, placeholder, headers}) => {
  const navigation = useNavigation();
  const [selectedStock, setSelectedStock] = useState('yes');
  const [saveAsDefault, setSaveAsDefault] = useState(false);

  const handleClose = () => {
    onClose?.();
    navigation.goBack();
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Filter</Text>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={24} color="#A0A3B1" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#A0A3B1" />
          <TextInput
            placeholder={placeholder || 'Search here'}
            placeholderTextColor="black"
            style={styles.searchInput}
          />
        </View>

        {/* Scrollable Filter Options */}
        <ScrollView style={styles.scrollView}>
          {headers?.map((item, index) => (
            <View key={index}>
              <Text style={styles.label}>{item}</Text>
              <DropdownButton
                title={item}
                icon={item === 'Warehouse Location' ? 'location-outline' : null}
              />
            </View>
          ))}

          {/* No Stock Selection */}
          <Text style={styles.label}>No Stock</Text>
          <View style={styles.radioButtonContainer}>
            <View style={styles.radioBorder}>
              <RadioButton.Group
                onValueChange={value => setSelectedStock(value)}
                value={selectedStock}>
                <View style={styles.radioButtonRow}>
                  <RadioButton value="yes" color="green" />
                  <Text>Yes</Text>
                </View>
              </RadioButton.Group>
            </View>

            <View style={styles.radioBorder}>
              <RadioButton.Group
                onValueChange={value => setSelectedStock(value)}
                value={selectedStock}>
                <View style={styles.radioButtonRow}>
                  <RadioButton value="no" color="gray" />
                  <Text>No</Text>
                </View>
              </RadioButton.Group>
            </View>
          </View>
        </ScrollView>

        {/* Save as Default Toggle & Search Button */}
        <View style={styles.footer}>
          <View style={styles.switchContainer}>
            <Switch value={saveAsDefault} onValueChange={setSaveAsDefault} />
            <Text style={styles.switchText}>Save as default</Text>
          </View>

          <TouchableOpacity style={styles.searchButton} onPress={handleClose}>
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
    padding: 20,
    backgroundColor: Colors.white,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F5F7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F8F8F8',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownText: {
    color: '#A0A3B1',
  },
  icon: {
    marginRight: 8,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  radioBorder: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#E0E0E0',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchText: {
    marginLeft: 8,
  },
  searchButton: {
    backgroundColor: '#6200EE',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  searchButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});

export default FilterScreen;
