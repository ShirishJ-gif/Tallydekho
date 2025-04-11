import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import {countries} from '../../utils/Constants';
import Colors from '../../utils/Colors';

const CountryPickernew = ({
  onSelect,
  phoneNumber,
  setPhoneNumber,
  Icons,
  setShowButton,
  setCountryCode,
  style,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[1]);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
    if (setShowButton) setShowButton(showDropdown);
  };

  const selectCountry = country => {
    setSelectedCountry(country);
    setShowDropdown(false);
    if (onSelect) onSelect(country);
    if (setShowButton) setShowButton(true);
    if (setCountryCode) setCountryCode(country.code);
  };

  return (
    <View style={[styles.inputRow, style]}>
      <TouchableOpacity
        style={styles.countryPickerButton}
        onPress={toggleDropdown}>
        <Text style={styles.callingCode}>
          {selectedCountry.flag} {selectedCountry.code}
        </Text>
        <View style={styles.icon}>{Icons.Expand(24, '#89839a')}</View>
      </TouchableOpacity>

      <View style={styles.divider} />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        placeholderTextColor={Colors.secondaryText}
        keyboardType="numeric"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        maxLength={10}
      />

      {showDropdown && (
        <View style={styles.dropdownContainer}>
          <FlatList
            data={countries}
            keyExtractor={item => item.code}
            nestedScrollEnabled
            style={{maxHeight: 370}}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => selectCountry(item)}
                style={styles.countryItem}>
                <Text style={{fontSize: 16, marginRight: 9}}>{item.flag}</Text>
                <Text style={styles.countryText}>
                  {item.name} ({item.code})
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.white,
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  countryPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
    paddingVertical: 12,
  },
  callingCode: {
    fontSize: 16,
    fontWeight: '400',
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: '#ccc',
    marginHorizontal: 10,
  },
  icon: {
    marginLeft: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    paddingLeft: 10,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    zIndex: 10,
    width: '106%',
  },
  countryText: {
    fontSize: 16,
  },
  countryItem: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default CountryPickernew;
