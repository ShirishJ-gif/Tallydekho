import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CustomSwitch from '../common/CustomSwitch';

const VehicleInfo = () => {
  return (
    <View style={styles.container}>
      {/* Title and Switch */}
      <View style={styles.headerRow}>
        <Text style={styles.heading}>
          Vehicles <Text style={styles.optional}> *optional</Text>
        </Text>
        <CustomSwitch />
      </View>

      {/* Subheading */}
      <Text style={styles.subHeading}>Vehicle Information</Text>

      {/* Input Fields */}
      <TextInput
        style={styles.inputBox}
        placeholder="Vehicle Number"
        placeholderTextColor="#8F939E"
      />
      <TextInput
        style={styles.inputBox}
        placeholder="Driver’s Name"
        placeholderTextColor="#8F939E"
      />
      <TextInput
        style={styles.inputBox}
        placeholder="Contact Number"
        placeholderTextColor="#8F939E"
        keyboardType="numeric"
        inputMode="numeric"
      />
      {/* <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#494D58',
  },
  optional: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  subHeading: {
    marginTop: 16,
    marginBottom: 10,
    fontSize: 12,
    color: '#8F939E',
  },
  inputBox: {
    backgroundColor: '#F0F2F5',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#07624C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default VehicleInfo;
