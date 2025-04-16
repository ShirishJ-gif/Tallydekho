// import React, {useState, useEffect} from 'react';
// import {View, Text, StyleSheet} from 'react-native';
// import {Avatar, Card, IconButton} from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import Header from '../common/Header';
// import DropDownPicker from 'react-native-dropdown-picker';
// import Feather from 'react-native-vector-icons/Feather';
// import Colors from '../../utils/Colors';

// const Profile = ({route, navigation}) => {
//   // State for Language Dropdown
//   const [languageOpen, setLanguageOpen] = useState(false);
//   const [language, setLanguage] = useState('English');
//   const [languageItems, setLanguageItems] = useState([
//     {label: 'English', value: 'English'},
//     {label: 'Hindi', value: 'Hindi'},
//     {label: 'French', value: 'French'},
//     {label: 'Spanish', value: 'Spanish'},
//   ]);

//   // State for Currency Dropdown
//   const [currencyOpen, setCurrencyOpen] = useState(false);
//   const [currency, setCurrency] = useState('₹ Rupee');
//   const [currencyItems, setCurrencyItems] = useState([
//     {label: '₹ Rupee', value: '₹ Rupee'},
//     {label: '$ Dollar (USD)', value: '$ Dollar (USD)'},
//     {label: '€ Euro', value: '€ Euro'},
//     {label: '£ Pound (GBP)', value: '£ Pound (GBP)'},
//     {label: '¥ Yen (JPY)', value: '¥ Yen (JPY)'},
//     {label: '₩ Won (KRW)', value: '₩ Won (KRW)'},
//     {label: '₽ Ruble (RUB)', value: '₽ Ruble (RUB)'},
//     {label: 'R$ Real (BRL)', value: 'R$ Real (BRL)'},
//     {label: '₺ Lira (TRY)', value: '₺ Lira (TRY)'},
//     {label: 'د.إ Dirham (AED)', value: 'د.إ Dirham (AED)'},
//     {label: '₪ Shekel (ILS)', value: '₪ Shekel (ILS)'},
//     {label: '₦ Naira (NGN)', value: '₦ Naira (NGN)'},
//     {label: '₫ Dong (VND)', value: '₫ Dong (VND)'},
//     {label: '฿ Baht (THB)', value: '฿ Baht (THB)'},
//     {label: 'CHF Franc (CHF)', value: 'CHF Franc (CHF)'},
//     {label: 'A$ Dollar (AUD)', value: 'A$ Dollar (AUD)'},
//   ]);

//   const [profileData, setProfileData] = useState({
//     name: 'Adam Juan',
//     phone: '+1 (9)3942894290',
//     email: 'adam@gmail.com',
//   });

//   useEffect(() => {
//     if (route.params?.updatedProfile) {
//       const {name, email} = route.params.updatedProfile;
//       setProfileData(prevData => ({
//         ...prevData,
//         name: name || prevData.name, // Update name only if provided
//         email: email || prevData.email, // Update email only if provided
//       }));
//     }
//   }, [route.params?.updatedProfile]);

//   return (
//     <>
//       <Header
//         title="Profile"
//         leftIcon="chevron-left"
//         rightIcon="log-out"
//         onLeftPress={() => navigation.goBack()}
//       />
//       <View style={styles.container}>
//         {/* Profile Card */}
//         <Card style={styles.profileCard}>
//           <View style={styles.profileContent}>
//             <View style={styles.avatarWrapper}>
//               <Avatar.Image
//                 size={80}
//                 source={{
//                   uri: 'https://randomuser.me/api/portraits/women/3.jpg',
//                 }}
//               />
//               <IconButton
//                 icon="pencil"
//                 size={16}
//                 iconColor="#6F7C97"
//                 containerColor="#F4F5FA"
//                 style={styles.editIcon}
//                 onPress={() => navigation.navigate('editProfile')}
//               />
//             </View>

//             {/* Display profile data */}
//             <Text style={styles.name}>{profileData.name}</Text>
//             <Text style={styles.phone}>{profileData.phone}</Text>
//             <Text style={styles.email}>{profileData.email}</Text>
//           </View>
//         </Card>

//         <Card style={styles.quickActionsCard}>
//           <View style={styles.quickActionsHeader}>
//             <Text style={styles.quickActionsTitle}>Quick Actions</Text>
//             <Feather name="more-horizontal" size={24} color="#6F7C97" />
//           </View>

//           <View style={styles.actionsContainer}>
//             {/* Default Language Dropdown */}
//             <View style={styles.actionItem}>
//               <View style={styles.iconContainer}>
//                 <Icon name="web" size={24} color="#6F7C97" />
//               </View>
//               <Text style={styles.dropdownLabel}>Default Language</Text>
//               <DropDownPicker
//                 open={languageOpen}
//                 value={language}
//                 items={languageItems}
//                 setOpen={setLanguageOpen}
//                 setValue={setLanguage}
//                 setItems={setLanguageItems}
//                 style={styles.dropdown}
//                 dropDownContainerStyle={styles.dropdownBox}
//                 ArrowDownIconComponent={({style}) => (
//                   <Icon
//                     name="chevron-down"
//                     size={20}
//                     color="#6F7C97"
//                     style={style}
//                   />
//                 )}
//               />
//             </View>

//             {/* Currency Dropdown */}
//             <View style={styles.actionItem}>
//               <View style={styles.iconContainer}>
//                 <Icon name="currency-inr" size={24} color="#6F7C97" />
//               </View>
//               <Text style={styles.dropdownLabel}>Currency</Text>
//               <DropDownPicker
//                 open={currencyOpen}
//                 value={currency}
//                 items={currencyItems}
//                 setOpen={setCurrencyOpen}
//                 setValue={setCurrency}
//                 setItems={setCurrencyItems}
//                 style={styles.dropdown}
//                 dropDownContainerStyle={styles.dropdownBox}
//                 ArrowDownIconComponent={({style}) => (
//                   <Icon
//                     name="chevron-down"
//                     size={20}
//                     color="#6F7C97"
//                     style={style}
//                   />
//                 )}
//               />
//             </View>
//           </View>
//         </Card>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F9FC',
//     alignItems: 'center',
//     paddingTop: 10,
//   },
//   profileCard: {
//     width: '90%',
//     backgroundColor: Colors.white,
//     padding: 20,
//     borderRadius: 12,
//     alignItems: 'center',
//     elevation: 3,
//   },
//   profileContent: {
//     alignItems: 'center',
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 10,
//   },
//   phone: {
//     fontSize: 14,
//     color: '#6e6e6e',
//     marginTop: 4,
//   },
//   email: {
//     fontSize: 14,
//     color: '#6e6e6e',
//   },
//   iconContainer: {
//     width: 42,
//     height: 42,
//     borderRadius: 20,
//     backgroundColor: Colors.backgroundColorPrimary,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 10,
//   },
//   avatarWrapper: {
//     position: 'relative',
//     width: 80,
//     height: 80,
//   },
//   editIcon: {
//     position: 'absolute',
//     right: -5,
//     bottom: -5,
//     zIndex: 10,
//     elevation: 4,
//     borderRadius: 20,
//   },
//   quickActionsCard: {
//     width: '92%',
//     backgroundColor: Colors.white,
//     padding: 20,
//     marginTop: 20,
//     borderRadius: 12,
//     elevation: 3,
//     shadowColor: Colors.black,
//     shadowOpacity: 0.1,
//     shadowOffset: {width: 0, height: 2},
//   },
//   quickActionsTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     textAlign: 'center',
//     color: Colors.primaryTitle,
//   },
//   quickActionsHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   actionsContainer: {
//     backgroundColor: Colors.white,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   actionItem: {
//     flex: 1,
//     alignItems: 'center',
//     padding: 15,
//     borderRadius: 20,
//     marginHorizontal: 5,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   dropdownLabel: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: Colors.primaryTitle,
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   dropdown: {
//     backgroundColor: '#F4F5FA',
//     borderColor: Colors.border,
//   },
//   dropdownBox: {
//     backgroundColor: '#F4F5FA',
//     borderColor: Colors.border,
//   },
// });

// export default Profile;

import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Avatar, Card, IconButton} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../common/Header';
import DropDownPicker from 'react-native-dropdown-picker';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = ({route, navigation}) => {
  // State for Language Dropdown
  const [languageOpen, setLanguageOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [languageItems, setLanguageItems] = useState([
    {label: 'English', value: 'English'},
    {label: 'Hindi', value: 'Hindi'},
    {label: 'French', value: 'French'},
    {label: 'Spanish', value: 'Spanish'},
    {label: 'German', value: 'German'},
    {label: 'Italian', value: 'Italian'},
    {label: 'Portuguese', value: 'Portuguese'},
    {label: 'Chinese', value: 'Chinese'},
    {label: 'Arabic', value: 'Arabic'},
    {label: 'Japanese', value: 'Japanese'},
    {label: 'Russian', value: 'Russian'},
    {label: 'Korean', value: 'Korean'},
    {label: 'Turkish', value: 'Turkish'},
    {label: 'Dutch', value: 'Dutch'},
    {label: 'Swedish', value: 'Swedish'},
    {label: 'Greek', value: 'Greek'},
  ]);

  // State for Currency Dropdown
  const [profileImage, setProfileImage] = useState(
    'https://randomuser.me/api/portraits/women/3.jpg',
  );

  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [currency, setCurrency] = useState('₹ Rupee');
  const [currencyItems, setCurrencyItems] = useState([
    {label: '₹ Rupee', value: '₹ Rupee'},
    {label: '$ Dollar ', value: '$ Dollar'},
    {label: '€ Euro', value: '€ Euro'},
    {label: '£ Pound ', value: '£ Pound (GBP)'},
    {label: '¥ Yen ', value: '¥ Yen (JPY)'},
    {label: '₩ Won ', value: '₩ Won (KRW)'},
    {label: '₽ Ruble ', value: '₽ Ruble (RUB)'},
    {label: 'R$ Real ', value: 'R$ Real (BRL)'},
    {label: '₺ Lira ', value: '₺ Lira (TRY)'},
    {label: 'د.إ Dirham ', value: 'د.إ Dirham (AED)'},
    {label: '₪ Shekel ', value: '₪ Shekel (ILS)'},
    {label: '₦ Naira ', value: '₦ Naira (NGN)'},
    {label: '₫ Dong ', value: '₫ Dong (VND)'},
    {label: '฿ Baht ', value: '฿ Baht (THB)'},
    {label: 'CHF Franc ', value: 'CHF Franc (CHF)'},
    {label: 'A$ Dollar ', value: 'A$ Dollar (AUD)'},
  ]);

  // State for profile data
  const [profileData, setProfileData] = useState({
    name: 'Adam Juan',
    phone: '+1 (9)3942894290', // This stays the same
    email: 'adam@gmail.com',
    image: null,
  });

  // Load profile data from AsyncStorage on component mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('profileData');
        if (storedProfile) {
          const parsed = JSON.parse(storedProfile);
          setProfileData({
            name: parsed.name,
            email: parsed.email,
            phone: parsed.phone || '+1 (9)3942894290',
          });
          if (parsed.image) {
            setProfileImage(parsed.image);
          }
        }
      } catch (error) {
        console.error('Error loading profile data:', error);
      }
    };

    loadProfile();

    if (route.params?.updatedProfile) {
      const {name, email, image} = route.params.updatedProfile;

      setProfileData(prevData => ({
        ...prevData,
        name: name || prevData.name,
        email: email || prevData.email,
      }));

      if (image) {
        setProfileImage(image);
        AsyncStorage.setItem('profileImage', image);
      }

      saveProfile(name, email, profileData.phone);

      navigation.setParams({updatedProfile: null}); // reset after applying
    }
  }, [route.params?.updatedProfile]);

  // Save profile details to AsyncStorage
  const saveProfile = async (name, email, phone) => {
    try {
      await AsyncStorage.setItem('name', name);
      await AsyncStorage.setItem('email', email);
      await AsyncStorage.setItem('phone', phone);
    } catch (error) {
      console.error('Error saving profile data:', error);
    }
  };

  return (
    <>
      <Header
        title="Profile"
        leftIcon="chevron-left"
        rightIcon="log-out"
        rightIconColor="#F56359"
        onLeftPress={() => navigation.navigate('settings')}
      />
      <View style={styles.container}>
        {/* Profile Section */}
        <View style={styles.profileCard}>
          <View style={styles.profileContent}>
            <View style={styles.avatarWrapper}>
              <Avatar.Image size={80} source={{uri: profileImage}} />
              <IconButton
                icon="pencil"
                size={16}
                iconColor="#6F7C97"
                containerColor="#F4F5FA"
                style={styles.editIcon}
                onPress={() => navigation.navigate('editProfile')}
              />
            </View>

            {/* Display profile data */}
            <Text style={styles.name}>{profileData.name}</Text>
            <Text style={styles.phone}>{profileData.phone}</Text>
            <Text style={styles.email}>{profileData.email}</Text>
          </View>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.quickActionsCard}>
          <View style={styles.quickActionsHeader}>
            <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            <Feather name="more-horizontal" size={24} color="#6F7C97" />
          </View>

          <View style={styles.actionsContainer}>
            {/* Default Language Dropdown */}
            <View style={styles.actionItem}>
              <View style={styles.iconContainer}>
                <Icon name="web" size={24} color="#6F7C97" />
              </View>
              <Text style={styles.dropdownLabel}>Default Language</Text>
              <DropDownPicker
                open={languageOpen}
                value={language}
                items={languageItems}
                setOpen={setLanguageOpen}
                setValue={setLanguage}
                setItems={setLanguageItems}
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownBox}
                ArrowDownIconComponent={({style}) => (
                  <Icon
                    name="chevron-down"
                    size={20}
                    color="#6F7C97"
                    style={style}
                  />
                )}
              />
            </View>

            {/* Currency Dropdown */}
            <View style={styles.actionItem}>
              <View style={styles.iconContainer}>
                <Icon name="currency-inr" size={24} color="#6F7C97" />
              </View>
              <Text style={styles.dropdownLabel}>Currency</Text>
              <DropDownPicker
                open={currencyOpen}
                value={currency}
                items={currencyItems}
                setOpen={setCurrencyOpen}
                setValue={setCurrency}
                setItems={setCurrencyItems}
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownBox}
                ArrowDownIconComponent={({style}) => (
                  <Icon
                    name="chevron-down"
                    size={20}
                    color="#6F7C97"
                    style={style}
                  />
                )}
              />
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC',
    alignItems: 'center',
    paddingTop: 10,
  },
  profileCard: {
    width: '90%',
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  profileContent: {
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  phone: {
    fontSize: 14,
    color: '#6e6e6e',
    marginTop: 4,
  },
  email: {
    fontSize: 14,
    color: '#6e6e6e',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 20,
    backgroundColor: Colors.backgroundColorPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
  },
  editIcon: {
    position: 'absolute',
    right: -5,
    bottom: -5,
    zIndex: 10,
    elevation: 4,
    borderRadius: 20,
  },
  quickActionsCard: {
    width: '90%',
    backgroundColor: Colors.white,
    padding: 20,
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickActionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: Colors.primaryTitle,
  },
  quickActionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  actionsContainer: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primaryTitle,
    marginBottom: 15,
    textAlign: 'center',
  },
  dropdown: {
    backgroundColor: '#F4F5FA',
    borderColor: Colors.border,
  },
  dropdownBox: {
    backgroundColor: '#F4F5FA',
    borderColor: Colors.border,
  },
});

export default Profile;
