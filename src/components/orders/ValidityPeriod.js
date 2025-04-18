import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const options = ['7 days', '15 days', '30 days', '60 days', '90 days'];

const ValidityPeriodDropdown = () => {
  const [selected, setSelected] = useState('30 days');
  const [showOptions, setShowOptions] = useState(false);

  const handleSelect = option => {
    setSelected(option);
    setShowOptions(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Validity Period</Text>

      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setShowOptions(!showOptions)}
        activeOpacity={0.8}>
        <Text style={styles.selectedText}>{selected}</Text>
        <Ionicons
          name={showOptions ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={Colors.IconColor}
          style={{marginLeft: 8}}
        />
      </TouchableOpacity>

      {showOptions && (
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.option}
              onPress={() => handleSelect(option)}>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  label: {
    fontSize: 12,
    color: '#8F939E',
    marginBottom: 6,
    fontWeight: '400',
    marginLeft:8
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ecf0f1',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  selectedText: {
    color: '#7f8c8d',
    fontSize: 16,
  },
  optionsContainer: {
    marginTop: 5,
    borderRadius: 10,
    borderColor: '#ecf0f1',
    borderWidth: 1,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomColor: '#ecf0f1',
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
});

export default ValidityPeriodDropdown;
