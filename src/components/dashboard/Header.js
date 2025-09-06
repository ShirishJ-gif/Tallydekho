// import React, {useState, useEffect} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
//   Dimensions,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Feather';
// import {useNavigation} from '@react-navigation/native';

// const {width: screenWidth} = Dimensions.get('window');

// const DashboardHeader = () => {
//   const [dropdownVisible, setDropdownVisible] = useState(false);
//   const navigation = useNavigation();

//   const companies = [
//     {id: '1', name: 'Tally Dekho', logo: require('../../assets/logo.png')},
//     {
//       id: '2',
//       name: 'Company XYZ Private Limited',
//       logo: require('../../assets/logo.png'),
//     },
//     {id: '3', name: 'Company ABC', logo: require('../../assets/logo.png')},
//   ];

//   const [selectedCompany, setSelectedCompany] = useState(companies[0]); // Default company

//   const minWidth = screenWidth * 0.4; // Minimum width
//   const maxWidth = screenWidth * 0.75; // Maximum width
//   const [containerWidth, setContainerWidth] = useState(minWidth);

//   useEffect(() => {
//     adjustWidth(selectedCompany.name);
//   }, [selectedCompany]);

//   const adjustWidth = name => {
//     const baseWidth = 60; // Space for icons and padding
//     const charWidth = 8.5; // Average character width
//     const estimatedWidth = baseWidth + name.length * charWidth;
//     const newWidth = Math.min(Math.max(estimatedWidth, minWidth), maxWidth);
//     setContainerWidth(newWidth);
//   };

//   const toggleDropdown = () => {
//     setDropdownVisible(!dropdownVisible);
//   };

//   const selectCompany = company => {
//     setSelectedCompany(company);
//     setDropdownVisible(false);
//   };

//   return (
//     <View style={styles.header}>
//       <View style={[styles.logoContainer, {width: containerWidth}]}>
//         <TouchableOpacity onPress={toggleDropdown} style={styles.logoWrapper}>
//           {/* <Image source={selectedCompany.logo} style={styles.logoImage} /> */}
//           <Text
//             style={[styles.appName, {maxWidth: containerWidth - 20}]}
//             numberOfLines={1}
//             ellipsizeMode="tail">
//             {selectedCompany.name}
//           </Text>
//           <Icon
//             name="chevron-down"
//             size={22}
//             color="#898E9A"
//             style={styles.chevronIcon}
//           />
//         </TouchableOpacity>

//         {/* Dropdown List */}
//         {dropdownVisible && (
//           <View style={[styles.dropdown, {width: containerWidth}]}>
//             <FlatList
//               data={companies}
//               keyExtractor={item => item.id}
//               renderItem={({item}) => (
//                 <TouchableOpacity
//                   style={styles.dropdownItem}
//                   onPress={() => selectCompany(item)}>
//                   {/* <Image source={item.logo} style={styles.companyLogo} /> */}
//                   <Text style={styles.companyName}>{item.name}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         )}
//       </View>

//       <View style={styles.iconContainer}>
//         <TouchableOpacity onPress={() => navigation.navigate('notification')}>
//           <Icon name="bell" size={24} color="#898E9A" />
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => navigation.navigate('settings')}>
//           <Icon
//             name="menu"
//             size={24}
//             color="#898E9A"
//             style={styles.iconSpacing}
//           />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: Colors.white,
//     paddingVertical: 5,
//   },
//   logoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     borderRadius: 8,
//     backgroundColor: Colors.white,
//   },
//   logoWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: 'transparent',
//     overflow: 'hidden',
//   },
//   logoImage: {
//     width: 30,
//     height: 30,
//     marginRight: 8,
//   },
//   appName: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: Colors.black,
//     flexShrink: 1,
//   },
//   chevronIcon: {
//     marginLeft: 8,
//   },
//   iconContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   iconSpacing: {
//     marginLeft: 15,
//   },
//   dropdown: {
//     position: 'absolute',
//     top: 50,
//     left: 0,
//     backgroundColor: Colors.white,
//     borderRadius: 8,
//     padding: 10,
//     zIndex: 10,
//     elevation: 5,
//   },
//   dropdownItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 10,
//   },
//   companyLogo: {
//     width: 24,
//     height: 24,
//     marginRight: 10,
//   },
//   companyName: {
//     fontSize: 16,
//   },
// });

// export default DashboardHeader;

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../utils/Colors';

const {width: screenWidth} = Dimensions.get('window');

const DashboardHeader = () => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigation = useNavigation();

  const companies = [
    {
      id: '1',
      name: 'Company XYZ Private Limited ',
      logo: require('../../assets/logo.png'),
    },
    {id: '2', name: 'Tally Dekho', logo: require('../../assets/logo.png')},
    {id: '3', name: 'Company ABC', logo: require('../../assets/logo.png')},
  ];

  const [selectedCompany, setSelectedCompany] = useState(companies[0]);

  const minWidth = screenWidth * 0.4;
  const maxWidth = screenWidth * 0.75;
  const [containerWidth, setContainerWidth] = useState(minWidth);

  useEffect(() => {
    adjustWidth(selectedCompany.name);
  }, [selectedCompany]);

  const adjustWidth = name => {
    const baseWidth = 60; // Padding & icon
    const charWidth = 8.5; // Character width estimate
    const estimatedWidth = baseWidth + name.length * charWidth;
    const newWidth = Math.min(Math.max(estimatedWidth, minWidth), maxWidth);
    setContainerWidth(newWidth);
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const selectCompany = company => {
    setSelectedCompany(company);
    setDropdownVisible(false);
  };

  return (
    <View style={styles.header}>
      <View style={[styles.logoContainer, {width: containerWidth}]}>
        <TouchableOpacity onPress={toggleDropdown} style={styles.logoWrapper}>
          <Text style={styles.appName} numberOfLines={1} ellipsizeMode="tail">
            {selectedCompany.name}
          </Text>
          <Icon name="chevron-down" size={22} color="#898E9A" />
        </TouchableOpacity>

        {dropdownVisible && (
          <View style={[styles.dropdown, {width: containerWidth}]}>
            <FlatList
              data={companies}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => selectCompany(item)}>
                  <Text style={styles.companyName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('notification')}>
          <Icon name="bell" size={24} color="#898E9A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('settings')}>
          <Icon
            name="menu"
            size={24}
            color="#898E9A"
            style={styles.iconSpacing}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 5,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  appName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
    flex: 1,
    marginRight: 8,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 15,
  },
  dropdown: {
    position: 'absolute',
    top: 50,
    left: 0,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 10,
    zIndex: 10,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  companyName: {
    fontSize: 16,
  },
});

export default DashboardHeader;
