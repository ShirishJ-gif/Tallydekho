import React, {useState, useEffect} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  BackHandler,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import {countries} from '../../utils/Constants';
import Colors from '../../utils/Colors';

const CustomTextInput2 = ({placeholder, value, onChangeText, leftIcon}) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [searchText, setSearchText] = useState('');

  const handleCountrySelect = country => {
    setSelectedCountry(country);
    setSelectedIcon(country.flag);
    setDropdownVisible(false);
    setSearchText(country.language); // Show selected language in input field
    onChangeText(country.language);
  };

  const handleDropdownToggle = () => {
    if (!dropdownVisible) {
      setSearchText(''); // Reset search so all countries show
    }
    setDropdownVisible(!dropdownVisible);
  };

  // Close dropdown on back button press
  useEffect(() => {
    const backAction = () => {
      if (dropdownVisible) {
        setDropdownVisible(false);
        return true; // Prevent default back action
      }
      return false; // Allow default back action
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Cleanup on unmount
  }, [dropdownVisible]);

  // Filter countries based on search input (only when typing)
  const filteredCountries = searchText
    ? countries.filter(
        item =>
          item.language.toLowerCase().includes(searchText.toLowerCase()) ||
          item.name.toLowerCase().includes(searchText.toLowerCase()),
      )
    : countries; // If searchText is empty, show all countries

  return (
    <View style={{width: '100%'}}>
      <TextInput
        value={searchText}
        onChangeText={text => {
          setSearchText(text);
          setDropdownVisible(true); // Show dropdown when typing
        }}
        mode="flat"
        left={
          <TextInput.Icon
            icon={() =>
              selectedIcon ? (
                <Text style={{fontSize: 20}}>{selectedIcon}</Text>
              ) : (
                leftIcon(24, Colors.black)
              )
            }
          />
        }
        right={
          <TextInput.Icon
            icon={dropdownVisible ? 'chevron-up' : 'chevron-down'}
            onPress={handleDropdownToggle} // Toggle dropdown and reset search
          />
        }
        placeholder={placeholder}
        placeholderTextColor="#8F9393"
        underlineColor="transparent"
        activeUnderlineColor="transparent"
        style={{
          width: '100%',
          marginBottom: 5,
          backgroundColor: Colors.white,
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          fontSize: 16,
          height: 50,
          paddingHorizontal: 12,
          justifyContent: 'center',
        }}
        theme={{
          colors: {
            primary: 'transparent',
            text: Colors.black,
            background: Colors.white,
          },
        }}
      />

      {/* Dropdown List */}
      {dropdownVisible && (
        <View
          style={{
            position: 'absolute',
            top: 55,
            width: '100%',
            backgroundColor: Colors.white,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#ccc',
            maxHeight: 370,
            zIndex: 999,
            elevation: 5,
          }}>
          <FlatList
            data={filteredCountries}
            keyExtractor={item => item.code}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => handleCountrySelect(item)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: '#ddd',
                }}>
                <Text style={{fontSize: 14, marginRight: 10}}>{item.flag}</Text>
                <Text
                  style={{
                    fontSize: 14,
                  }}>{`${item.name} (${item.language})`}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default CustomTextInput2;
