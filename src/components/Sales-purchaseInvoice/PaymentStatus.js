import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const paymentOptions = ['Payment Received', '15 Days', '30 Days', 'Custom'];

const PaymentDropdown = () => {
  const [selectedOption, setSelectedOption] = useState('Payment Received');
  const [dropdownVisible, setDropdownVisible] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Payment Status</Text>

      <TouchableOpacity
        style={styles.dropdownHeader}
        onPress={() => setDropdownVisible(!dropdownVisible)}
        activeOpacity={0.8}>
        <Text style={styles.selectedText}>{selectedOption}</Text>
        <Icon name="chevron-down-outline" size={20} color="#999" />
      </TouchableOpacity>

      {dropdownVisible && (
        <View style={styles.dropdownBody}>
          {paymentOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                option === 'Custom' && styles.customOption,
              ]}
              onPress={() => {
                setSelectedOption(option);
                setDropdownVisible(false);
              }}>
              <Text
                style={[
                  styles.optionText,
                  option === 'Custom' && styles.customText,
                ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
  label: {
    color: '#8F939E',
    marginBottom: 8,
  },
  dropdownHeader: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  selectedText: {
    color: '#666',
  },
  dropdownBody: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  option: {
    padding: 14,
  },
  optionText: {
    color: '#000',
  },
  customOption: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    backgroundColor: '#fafafa',
  },
  customText: {
    color: '#555',
  },
});

export default PaymentDropdown;
