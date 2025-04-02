import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  FlatList,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import CountryPickernew from '../common/Countrypicker';
import {globalStyles, Icons} from '../../utils/Constants';

const PartyInformation = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState('Customer A');
  const [searchText, setSearchText] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState('+91');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const customers = [
    {id: '1', name: 'John Doeloe'},
    {id: '2', name: 'John Doemastik'},
  ];

  const handleCountrySelect = country => {
    console.log('Selected Country:', country);
    setCountryCode(country.callingCode); // Assuming country.callingCode gives the country code
  };
  const [showButton, setShowButton] = useState(true);
  const [countryCode, setCountryCode] = useState('+91');
  const countryCodes = ['+91', '+1', '+44', '+61', '+81'];

  return (
    <View style={{padding: 16, backgroundColor: '#F9F9F9', borderRadius: 12}}>
      <Text style={{fontSize: 16, fontWeight: 'bold', marginBottom: 8}}>
        Party Information
      </Text>

      {/* Entry Mode Toggle */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}>
        <Text style={{fontSize: 14, color: '#555'}}>Entry Mode</Text>
        <Switch
          value={isEnabled}
          onValueChange={() => setIsEnabled(!isEnabled)}
        />
      </View>

      {/* Customer Selection Dropdown */}
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 12,
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          backgroundColor: '#fff',
          marginBottom: 10,
        }}
        onPress={() => setShowDropdown(!showDropdown)}>
        <Text>{selectedCustomer}</Text>
        <MaterialIcons
          name={showDropdown ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={24}
          color="#555"
        />
      </TouchableOpacity>

      {showDropdown && (
        <View
          style={{
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            padding: 8,
            marginBottom: 10,
          }}>
          <TextInput
            placeholder="Search for customer..."
            value={searchText}
            onChangeText={setSearchText}
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              borderRadius: 6,
              padding: 8,
              marginBottom: 10,
            }}
          />
          <TouchableOpacity
            style={{flexDirection: 'row', alignItems: 'center', padding: 8}}>
            <Feather name="user-plus" size={20} color="#007AFF" />
            <Text style={{marginLeft: 8, color: '#007AFF'}}>
              Add New Customer
            </Text>
          </TouchableOpacity>
          <FlatList
            data={customers.filter(c =>
              c.name.toLowerCase().includes(searchText.toLowerCase()),
            )}
            scrollEnabled={false}
            removeClippedSubviews={false}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <TouchableOpacity
                style={{flexDirection: 'row', alignItems: 'center', padding: 8}}
                onPress={() => {
                  setSelectedCustomer(item.name);
                  setShowDropdown(false);
                }}>
                <Feather name="user" size={20} color="#555" />
                <Text style={{marginLeft: 8}}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Personal Information Section */}
      <Text style={{fontSize: 14, color: '#555', marginBottom: 4}}>
        Personal Information <Text style={{color: 'red'}}>*optional</Text>
      </Text>
      <TextInput
        placeholder="Email"
        placeholderTextColor={'#000'}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          backgroundColor: '#fff',
        }}
      />

      {/* Phone Number with Country Code */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          // borderWidth: 1,
          // borderColor: '#ccc',
          // borderRadius: 8,
          // backgroundColor: '#fff',
          // marginBottom: 10,
        }}>
        {/* <TouchableOpacity
          style={{padding: 10, borderRightWidth: 1, borderRightColor: '#ccc'}}
          onPress={() => setShowCountryDropdown(!showCountryDropdown)}>
          <Text>{selectedCountryCode}</Text>
        </TouchableOpacity> */}

        {/* <TextInput
          placeholder="**********"
          placeholderTextColor={'#000'}
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          style={{flex: 1, padding: 10}}
        /> */}
      </View>

      <CountryPickernew
        onSelect={handleCountrySelect}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        Icons={Icons}
        setShowButton={setShowButton}
        setCountryCode={setCountryCode}
      />

      {showCountryDropdown && (
        <View
          style={{
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            padding: 8,
            marginBottom: 10,
            position: 'absolute',
            top: 270,
            left: 16,
            zIndex: 10,
          }}>
          {countryCodes.map(code => (
            <TouchableOpacity
              key={code}
              onPress={() => {
                setSelectedCountryCode(code);
                setShowCountryDropdown(false);
              }}
              style={{padding: 8}}>
              <Text>{code}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Address Fields */}
      <TextInput
        placeholder="Address 1"
        placeholderTextColor={'#000'}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          backgroundColor: '#fff',
        }}
      />
      <TextInput
        placeholder="Address 2"
        placeholderTextColor={'#000'}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 10,
          backgroundColor: '#fff',
        }}
      />
    </View>
  );
};

export default PartyInformation;
