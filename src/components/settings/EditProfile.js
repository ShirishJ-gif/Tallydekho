// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import {Avatar} from 'react-native-paper';
// import DropDownPicker from 'react-native-dropdown-picker';
// import Icon from 'react-native-vector-icons/Feather';
// import Header from '../common/Header';
// import Colors from '../../utils/Colors';

// const EditProfile = ({navigation}) => {
//   const [identifierOpen, setIdentifierOpen] = useState(false);
//   const [identifier, setIdentifier] = useState(null);
//   const [identifierItems, setIdentifierItems] = useState([
//     {label: 'GSTIN', value: 'gstin'},
//     {label: 'PAN', value: 'pan'},
//     {label: 'Other', value: 'other'},
//   ]);

//   const [name, setName] = useState('');
//   const [businessName, setBusinessName] = useState('');
//   const [email, setEmail] = useState('');
//   const [address, setAddress] = useState('');

//   return (
//     <>
//       <Header
//         title="Edit Profile"
//         leftIcon="chevron-left"
//         onLeftPress={() => navigation.goBack()}
//       />
//       <ScrollView contentContainerStyle={styles.container}>
//         <View style={styles.profileContent}>
//           <Avatar.Image
//             size={100}
//             source={{
//               uri: 'https://randomuser.me/api/portraits/women/3.jpg',
//             }}
//           />

//           <View style={styles.row}>
//             <TouchableOpacity style={styles.changePhoto}>
//               <Icon name="edit-2" size={16} color="#6F7C97" />
//               <Text style={styles.changePhotoText}> Change Photo</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <Text style={styles.label}>Name</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Adam Juan"
//           placeholderTextColor={'#8F939E'}
//           value={name}
//           onChangeText={setName}
//         />

//         <Text style={styles.label}>Business Name</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Business A"
//           placeholderTextColor={'#8F939E'}
//           value={businessName}
//           onChangeText={setBusinessName}
//         />

//         <Text style={styles.label}>
//           Email Address <Text style={{color: 'red'}}>*</Text>
//         </Text>
//         <TextInput
//           style={styles.input}
//           placeholder="example@gmail.com"
//           placeholderTextColor={'#8F939E'}
//           value={email}
//           onChangeText={setEmail}
//         />

//         <Text style={styles.label}>Address</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Address 1"
//           placeholderTextColor={'#8F939E'}
//           value={address}
//           onChangeText={setAddress}
//         />

//         <TouchableOpacity style={styles.addAddress}>
//           <View style={{flexDirection: 'row', alignItems: 'center'}}>
//             <Text style={styles.addText}>Add address</Text>
//             <Icon
//               name="plus"
//               size={20}
//               color={'#6F7C97'}
//               style={{marginLeft: 6}}
//             />
//           </View>
//         </TouchableOpacity>

//         <Text style={styles.label}>Optional Identifiers</Text>
//         <DropDownPicker
//           open={identifierOpen}
//           value={identifier}
//           items={identifierItems}
//           setOpen={setIdentifierOpen}
//           setValue={setIdentifier}
//           setItems={setIdentifierItems}
//           placeholder="GSTIN, PAN, or other regional business identifiers."
//           placeholderTextColor="#8F939E"
//           style={styles.dropdown}
//           dropDownContainerStyle={{borderWidth: 0}}
//         />

//         <TouchableOpacity
//           style={styles.saveButton}
//           onPress={() => {
//             const profileData = {
//               name,
//               businessName,
//               email,
//               address,
//               identifier,
//             };
//             navigation.navigate('profile', {
//               updatedProfile: profileData,
//             });
//           }}>
//           <Text style={styles.saveText}>Save</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 12,
//     backgroundColor: '#F8F9FC',
//   },
//   profileContent: {
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   changePhoto: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   row: {
//     backgroundColor: '#fff',
//     paddingVertical: 6,
//     alignItems: 'center',
//     marginTop: 10,
//     borderRadius: 20,
//     paddingHorizontal: 10,
//   },
//   changePhotoText: {
//     fontSize: 14,
//     color: '#494D58',
//   },
//   label: {
//     marginBottom: 4,
//     color: '#8F939E',
//   },
//   input: {
//     backgroundColor: '#fff',
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     borderRadius: 8,
//     marginBottom: 16,
//     borderColor: '#F0EFF4',
//     borderWidth: 1,
//     color: '#494D58',
//   },
//   addAddress: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#ECEFF7',
//     padding: 12,
//     borderRadius: 8,
//     justifyContent: 'center', // Change here to center the text
//     marginBottom: 16,
//   },
//   addText: {
//     fontSize: 16,
//     color: '#494D58',
//   },
//   dropdown: {
//     backgroundColor: '#fff',
//     borderColor: '#F0EFF4',
//     borderWidth: 1,
//     marginBottom: 25,
//   },
//   saveButton: {
//     backgroundColor: Colors.primary || '#0A7746',
//     padding: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   saveText: {
//     color: '#fff',
//     fontSize: 16,
//   },
// });

// export default EditProfile;

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {Avatar} from 'react-native-paper';
import DropDownPicker from 'react-native-dropdown-picker';
import Icon from 'react-native-vector-icons/Feather';
import {launchImageLibrary} from 'react-native-image-picker';
import Header from '../common/Header';
import Colors from '../../utils/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

const EditProfile = ({navigation}) => {
  // const [identifierOpen, setIdentifierOpen] = useState(false);
  // const [identifier, setIdentifier] = useState(null);
  // const [identifierItems, setIdentifierItems] = useState([
  //   {label: 'GSTIN', value: 'gstin'},
  //   {label: 'PAN', value: 'pan'},
  //   {label: 'Other', value: 'other'},
  // ]);

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const [image, setImage] = useState(null);

  // Load image from AsyncStorage when the component is mounted
  useEffect(() => {
    const loadProfileImage = async () => {
      const storedImage = await AsyncStorage.getItem('profileImage');
      if (storedImage) {
        setImage(storedImage);
      }
    };

    loadProfileImage();
  }, []);

  const handleImagePick = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };

    launchImageLibrary(options, async response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const uri = response.assets?.[0]?.uri;
        if (uri) {
          setImage(uri);
          await AsyncStorage.setItem('profileImage', uri); // Save to AsyncStorage
        }
      }
    });
  };

  const defaultImage = 'https://randomuser.me/api/portraits/women/3.jpg';

  return (
    <>
      <Header
        title="Edit Profile"
        // leftIcon="chevron-left"
        // onLeftPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileContent}>
          <Avatar.Image
            size={100}
            source={{
              uri: image || defaultImage,
            }}
          />

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.changePhoto}
              onPress={handleImagePick}>
              <Icon name="edit-2" size={16} color="#6F7C97" />
              <Text style={styles.changePhotoText}> Change Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Adam Juan"
          placeholderTextColor={'#8F939E'}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Business Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Business A"
          placeholderTextColor={'#8F939E'}
          value={businessName}
          onChangeText={setBusinessName}
        />

        <Text style={styles.label}>
          Email Address <Text style={{color: 'red'}}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor={'#8F939E'}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Address 1"
          placeholderTextColor={'#8F939E'}
          value={address}
          onChangeText={setAddress}
        />

        <TouchableOpacity style={styles.addAddress}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.addText}>Add address</Text>
            <Icon
              name="plus"
              size={20}
              color={'#6F7C97'}
              style={{marginLeft: 6}}
            />
          </View>
        </TouchableOpacity>

        <Text style={styles.label}>Optional Identifiers</Text>
        {/* <DropDownPicker
          open={identifierOpen}
          value={identifier}
          items={identifierItems}
          setOpen={setIdentifierOpen}
          setValue={setIdentifier}
          setItems={setIdentifierItems}
          placeholder="GSTIN, PAN, or other regional business identifiers."
          placeholderTextColor="#8F939E"
          style={styles.dropdown}
          dropDownContainerStyle={{borderWidth: 0}}
        /> */}

        <TouchableOpacity
          style={styles.saveButton}
          onPress={async () => {
            Toast.show({
              type: 'success',
              text1: 'Profile Updated Successfully',
            });

            try {
              // Get old profile data first
              const oldProfile = await AsyncStorage.getItem('profileData');
              const oldData = oldProfile ? JSON.parse(oldProfile) : {};

              // Merge old and new (new ones override only if they have a value)
              const profileData = {
                name: name || oldData.name,
                businessName: businessName || oldData.businessName,
                email: email || oldData.email,
                address: address || oldData.address,
                identifier: identifier || oldData.identifier,
                image: image || oldData.image,
              };

              // Save merged profile
              await AsyncStorage.setItem(
                'profileData',
                JSON.stringify(profileData),
              );

              // Show toast and delay navigation to profile screen
              setTimeout(() => {
                navigation.navigate('profile', {updatedProfile: profileData});
              }, 3000); // 4 seconds delay
            } catch (error) {
              console.error('Error updating profile:', error);
            }
          }}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#F8F9FC',
  },
  profileContent: {
    alignItems: 'center',
    marginBottom: 30,
  },
  changePhoto: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    alignItems: 'center',
    marginTop: 10,
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  changePhotoText: {
    fontSize: 14,
    color: '#494D58',
  },
  label: {
    marginBottom: 4,
    color: '#8F939E',
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 16,
    borderColor: '#F0EFF4',
    borderWidth: 1,
    color: '#494D58',
  },
  addAddress: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEFF7',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginBottom: 16,
  },
  addText: {
    fontSize: 16,
    color: '#494D58',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderColor: '#F0EFF4',
    borderWidth: 1,
    marginBottom: 25,
  },
  saveButton: {
    backgroundColor: Colors.primary || '#0A7746',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default EditProfile;
