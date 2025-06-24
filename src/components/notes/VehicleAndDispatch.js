import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomSwitchTwo from '../common/CustomSwitchTwo';

const DispatchInfo = () => {
  const [dispatchMethod, setDispatchMethod] = useState('Transport');
  const [trackingNo, setTrackingNo] = useState('');
  const [showVehicleInfo, setShowVehicleInfo] = useState(false);
  const [narration, setNarration] = useState('');
  const [showDispatchDropdown, setShowDispatchDropdown] = useState(false);

  const dispatchMethods = [
    {id: 'transport', label: 'Transport', icon: 'car-outline'},
    {id: 'courier', label: 'Courier', icon: 'cube-outline'},
    {id: 'pickup', label: 'Self Pickup', icon: 'person-outline'},
    {id: 'delivery', label: 'Home Delivery', icon: 'home-outline'},
  ];

  const selectedMethod = dispatchMethods.find(
    method => method.label === dispatchMethod,
  );

  const handleDispatchMethodSelect = method => {
    setDispatchMethod(method.label);
    setShowDispatchDropdown(false);
  };

  return (
    <View style={styles.container}>
      {/* Dispatch Method */}
      <Text style={styles.label}>Dispatch Method</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setShowDispatchDropdown(!showDispatchDropdown)}>
        <Icon
          name={selectedMethod?.icon || 'car-outline'}
          size={20}
          color={Colors.darkGray}
        />
        <Text style={styles.dropdownText}>{dispatchMethod}</Text>
        <Icon
          name={
            showDispatchDropdown ? 'chevron-up-outline' : 'chevron-down-outline'
          }
          size={20}
          color={Colors.darkGray}
        />
      </TouchableOpacity>

      {/* Dropdown Options */}
      {showDispatchDropdown && (
        <View style={styles.dropdownList}>
          {dispatchMethods.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.dropdownItem,
                dispatchMethod === method.label && styles.selectedDropdownItem,
              ]}
              onPress={() => handleDispatchMethodSelect(method)}>
              <Icon name={method.icon} size={18} color="#444" />
              <Text style={styles.dropdownItemText}>{method.label}</Text>
              {dispatchMethod === method.label && (
                <Icon
                  name="checkmark-circle"
                  size={18}
                  color="green"
                  style={styles.checkIcon}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Tracking No. */}
      <Text style={styles.label}>
        Tracking No. <Text style={styles.optionalText}>(Optional)</Text>
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Enter tracking number"
        value={trackingNo}
        onChangeText={setTrackingNo}
        placeholderTextColor="#8F939E"
      />

      {/* Vehicle Info Toggle */}
      <View style={styles.toggleRow}>
        <Text style={styles.vehicleLabel}>Vehicle Information</Text>
        <CustomSwitchTwo
          isOn={showVehicleInfo}
          onToggle={() => setShowVehicleInfo(!showVehicleInfo)}
        />
      </View>

      {/* Vehicle Info Fields (Conditional) */}
      {showVehicleInfo && (
        <View style={{marginTop: 12}}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder=""
            placeholderTextColor="#8F939E"
          />

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                keyboardType="numeric"
                style={styles.input}
                placeholder=""
                placeholderTextColor="#8F939E"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Vehicle Number</Text>
              <TextInput
                style={styles.input}
                placeholder=""
                placeholderTextColor="#8F939E"
              />
            </View>
          </View>
        </View>
      )}

      {/* Narration */}
      <Text style={styles.label}>
        Narration <Text style={styles.mandatoryAsterisk}>*</Text>
        <Text style={styles.mandatoryText}>Mandatory</Text>
      </Text>
      <TextInput
        style={[styles.input, styles.notesBox]}
        placeholder="Enter Notes"
        value={narration}
        onChangeText={setNarration}
        multiline
        placeholderTextColor="#8F939E"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  label: {
    fontWeight: '400',
    color: '#8F939E',
    marginTop: 14,
    marginBottom: 4,
    fontSize: 14,
  },
  optionalText: {
    color: '#999',
    fontSize: 12,
  },
  mandatoryAsterisk: {
    color: '#f00',
    fontSize: 14,
    fontWeight: 'bold',
  },
  mandatoryText: {
    color: '#8F939E',
    fontSize: 12,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    minHeight: 48,
  },
  dropdownText: {
    flex: 1,
    marginLeft: 8,
    color: '#333',
    fontSize: 14,
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedDropdownItem: {
    backgroundColor: '#fff',
  },
  dropdownItemText: {
    flex: 1,
    marginLeft: 8,
    color: '#333',
    fontSize: 14,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    color: '#333',
    backgroundColor: '#fff',
    fontSize: 14,
    height: 40,
  },
  notesBox: {
    height: 50,
    textAlignVertical: 'top',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  vehicleLabel: {
    fontWeight: '600',
    fontSize: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  halfInput: {
    flex: 1,
  },
});

export default DispatchInfo;
