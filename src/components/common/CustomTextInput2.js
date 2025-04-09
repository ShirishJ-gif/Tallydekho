import React, {useState, useEffect} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  BackHandler,
  StyleSheet,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import {countries} from '../../utils/Constants';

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
      setSearchText('');
    }
    setDropdownVisible(!dropdownVisible);
  };

  useEffect(() => {
    const backAction = () => {
      if (dropdownVisible) {
        setDropdownVisible(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [dropdownVisible]);

  const filteredCountries = searchText
    ? countries.filter(
        item =>
          item.language.toLowerCase().includes(searchText.toLowerCase()) ||
          item.name.toLowerCase().includes(searchText.toLowerCase()),
      )
    : countries;

  return (
    <View style={styles.container}>
      <TextInput
        value={searchText}
        onChangeText={text => {
          setSearchText(text);
          setDropdownVisible(true);
        }}
        mode="flat"
        left={
          <TextInput.Icon
            icon={() =>
              selectedIcon ? (
                <Text style={styles.iconText}>{selectedIcon}</Text>
              ) : (
                leftIcon(24, '#000')
              )
            }
          />
        }
        right={
          <TextInput.Icon
            icon={dropdownVisible ? 'chevron-up' : 'chevron-down'}
            onPress={handleDropdownToggle}
          />
        }
        placeholder={placeholder}
        placeholderTextColor="#8F9393"
        underlineColor="transparent"
        activeUnderlineColor="transparent"
        style={styles.textInput}
        theme={{
          colors: {
            primary: 'transparent',
            text: '#000',
            background: '#fff',
          },
        }}
      />

      {dropdownVisible && (
        <View style={styles.dropdown}>
          <FlatList
            data={filteredCountries}
            keyExtractor={item => item.code}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => handleCountrySelect(item)}
                style={styles.dropdownItem}>
                <Text style={styles.flagText}>{item.flag}</Text>
                <Text style={styles.countryText}>
                  {`${item.name} (${item.language})`}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default CustomTextInput2;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  textInput: {
    width: '100%',
    marginBottom: 5,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
    height: 50,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  dropdown: {
    position: 'absolute',
    top: 55,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    maxHeight: 370,
    zIndex: 999,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  flagText: {
    fontSize: 14,
    marginRight: 10,
  },
  countryText: {
    fontSize: 14,
    color: '#000', 
  },
});
