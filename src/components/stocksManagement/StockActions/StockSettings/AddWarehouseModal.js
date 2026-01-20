import React, {useState, useEffect, useCallback, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import { useInputNavigation } from '../../StockOverview/TotalStock/Components/inputNavigation';
import {validatePhoneNumber, validateEmail} from '../../../../utils/Validations';

const AddWarehouseModal = ({visible, onClose, onSave}) => {
  const [warehouseCode, setWarehouseCode] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [racks, setRacks] = useState([
    {rack: '23 A', label: 'Bay 12'},
  ]);
  const [newRack, setNewRack] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [narration, setNarration] = useState('');
  const [saveStatus, setSaveStatus] = useState('save'); // 'save', 'saving', 'saved'

  // Validation states - using errors object for consistency
  const [errors, setErrors] = useState({});

  // Keyboard and scroll management
  const scrollViewRef = useRef(null);

  // Field names in order (text inputs only, excluding multiline fields)
  const fieldNames = [
    'warehouseCode',
    'name',
    'phoneNumber',
    'email',
    'zipCode',
    'newRack',
    'newLabel',
  ];

  // Use common input navigation hook
  const {
    getInputRef,
    getContainerRef,
    handleInputFocus,
    handleContainerLayout,
    clearInputRefs,
    getKeyboardType,
    handleSubmitEditing,
  } = useInputNavigation(fieldNames.length, scrollViewRef);

  // Reset state when modal becomes visible
  useEffect(() => {
    if (visible) {
      resetForm();
      setSaveStatus('save');
      clearInputRefs();
    }
  }, [visible]);

  const handleSave = async () => {
    // Clear previous errors
    const newErrors = {};

    // Validation for mandatory fields
    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Validate phone number using Validations.js (handles empty strings)
    const phoneValidationError = validatePhoneNumber(phoneNumber);
    if (phoneValidationError) {
      newErrors.phoneNumber = phoneValidationError;
    }

    // Validate email using Validations.js (handles empty strings)
    const emailValidationError = validateEmail(email);
    if (emailValidationError) {
      newErrors.email = emailValidationError;
    }

    // Set errors and return if validation fails
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({y: 0, animated: true});
      }, 100);
      return;
    }

    // Clear errors if validation passes
    setErrors({});
    setSaveStatus('saving');

    // Create new warehouse object
    const newWarehouse = {
      id: Date.now(),
      name: name.trim() || 'Test Warehouse',
      location: address.trim() || 'New Delhi, India',
      code: warehouseCode.trim() || 'TEST-001',
      isExpanded: false,
      cycleCountFrequency: 'Weekly',
      autoArchiveLayer: '12',
    };

    // Simulate API call
    setTimeout(() => {
      setSaveStatus('saved');

      // Keep saved state visible for 1.5 seconds, then save (parent will close with animation)
      setTimeout(() => {
        // Call onSave to add warehouse to the list
        if (onSave) {
          onSave(newWarehouse);
        }
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setSaveStatus('save');
          resetForm();
        }, 300);
      }, 1500);
    }, 1500);
  };

  const handlePhoneChange = (text) => {
    setPhoneNumber(text);
    // Clear error when user starts typing again
    if (errors.phoneNumber) {
      setErrors(prev => ({...prev, phoneNumber: ''}));
    }
  };

  const handlePhoneBlur = () => {
    // Validate only when user switches to next field
    const error = validatePhoneNumber(phoneNumber);
    if (error) {
      setErrors(prev => ({...prev, phoneNumber: error}));
    } else {
      setErrors(prev => ({...prev, phoneNumber: ''}));
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    // Clear error when user starts typing again
    if (errors.email) {
      setErrors(prev => ({...prev, email: ''}));
    }
  };

  const handleEmailBlur = () => {
    // Validate only when user switches to next field
    const error = validateEmail(email);
    if (error) {
      setErrors(prev => ({...prev, email: error}));
    } else {
      setErrors(prev => ({...prev, email: ''}));
    }
  };

  const resetForm = () => {
    setWarehouseCode('');
    setName('');
    setPhoneNumber('');
    setEmail('');
    setAddress('');
    setZipCode('');
    setRacks([{rack: '23 A', label: 'Bay 12'}]);
    setNewRack('');
    setNewLabel('');
    setNarration('');
    setErrors({});
  };

  const addRack = () => {
    if (newRack.trim() && newLabel.trim()) {
      setRacks([...racks, {rack: newRack.trim(), label: newLabel.trim()}]);
      setNewRack('');
      setNewLabel('');
    }
  };

  const removeRack = index => {
    setRacks(racks.filter((_, i) => i !== index));
  };

  const handleCancel = useCallback(() => {
    if (saveStatus !== 'saving') {
      resetForm();
      setSaveStatus('save');
      onClose();
    }
  }, [onClose, saveStatus]);

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={handleCancel}
      showCloseButton={false}
      scrollable={true}
      maxHeight={'84%'}
      statusBarTranslucent={true}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Warehouse</Text>
        <TouchableOpacity
          onPress={handleCancel}
          disabled={saveStatus === 'saving'}>
          <Feather name="x" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}>
              <View style={styles.formSection}>
                <View
                  ref={getContainerRef(0)}
                  onLayout={e => handleContainerLayout(0, e)}
                  style={styles.inputGroup}>
                  <Text style={styles.label}>Warehouse Code</Text>
                  <TextInput
                    ref={getInputRef(0)}
                    style={styles.input}
                    value={warehouseCode}
                    onChangeText={setWarehouseCode}
                    placeholder="Add Code"
                    placeholderTextColor={'#8F939E'}
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(0)}
                    onSubmitEditing={() => handleSubmitEditing(0, 1, 'next')}
                  />
                </View>

                <View
                  ref={getContainerRef(1)}
                  onLayout={e => handleContainerLayout(1, e)}
                  style={styles.inputGroup}>
                  <Text style={styles.label}>
                    Name <Text style={styles.required}>*</Text>
                  </Text>
                  <TextInput
                    ref={getInputRef(1)}
                    style={[
                      styles.input,
                      errors.name && styles.inputError,
                    ]}
                    value={name}
                    onChangeText={text => {
                      setName(text);
                      if (errors.name) {
                        setErrors(prev => ({...prev, name: ''}));
                      }
                    }}
                    placeholder="Add Name"
                    placeholderTextColor={'#8F939E'}
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(1)}
                    onSubmitEditing={() => handleSubmitEditing(1, 2, 'next')}
                  />
                  {errors.name && (
                    <Text style={styles.errorText}>{errors.name}</Text>
                  )}
                </View>

                <View style={styles.row}>
                  <View
                    ref={getContainerRef(2)}
                    onLayout={e => handleContainerLayout(2, e)}
                    style={[styles.inputGroup, {flex: 1}]}>
                    <Text style={styles.label}>Phone Number</Text>
                    <TextInput
                      ref={getInputRef(2)}
                      style={[
                        styles.input,
                        errors.phoneNumber && styles.inputError,
                      ]}
                      value={phoneNumber}
                      onChangeText={handlePhoneChange}
                      onBlur={handlePhoneBlur}
                      placeholder="Enter Phone number"
                      placeholderTextColor={'#8F939E'}
                      keyboardType="phone-pad"
                      returnKeyType="next"
                      blurOnSubmit={false}
                      onFocus={() => handleInputFocus(2)}
                      onSubmitEditing={() => handleSubmitEditing(2, 3, 'next')}
                    />
                    {errors.phoneNumber && (
                      <Text style={styles.errorText}>{errors.phoneNumber}</Text>
                    )}
                  </View>
                  <View
                    ref={getContainerRef(3)}
                    onLayout={e => handleContainerLayout(3, e)}
                    style={[styles.inputGroup, {flex: 1}]}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                      ref={getInputRef(3)}
                      style={[
                        styles.input,
                        errors.email && styles.inputError,
                      ]}
                      value={email}
                      onChangeText={handleEmailChange}
                      onBlur={handleEmailBlur}
                      placeholder="Enter Email"
                      placeholderTextColor={'#8F939E'}
                      keyboardType="email-address"
                      returnKeyType="next"
                      blurOnSubmit={false}
                      onFocus={() => handleInputFocus(3)}
                      onSubmitEditing={() => handleSubmitEditing(3, 4, 'next')}
                    />
                    {errors.email && (
                      <Text style={styles.errorText}>{errors.email}</Text>
                    )}
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Address</Text>
                  <TextInput
                    style={styles.input}
                    value={address}
                    onChangeText={setAddress}
                    placeholder="Enter full address"
                    placeholderTextColor={'#8F939E'}
                    multiline
                    returnKeyType="next"
                    blurOnSubmit={false}
                  />
                </View>

                <View
                  ref={getContainerRef(4)}
                  onLayout={e => handleContainerLayout(4, e)}
                  style={styles.inputGroup}>
                  <Text style={styles.label}>Zip Code</Text>
                  <TextInput
                    ref={getInputRef(4)}
                    style={styles.input}
                    value={zipCode}
                    onChangeText={setZipCode}
                    placeholder="Zip Code"
                    placeholderTextColor={'#8F939E'}
                    keyboardType="numeric"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onFocus={() => handleInputFocus(4)}
                    onSubmitEditing={() => handleSubmitEditing(4, 5, 'next')}
                  />
                </View>
              </View>

              <View style={styles.formSection}>
                <Text style={styles.label}>Racks</Text>
                
                {/* Existing Racks */}
                {racks.map((rackItem, index) => (
                  <View key={index} style={styles.rackItem}>
                    <View style={styles.rackBox}>
                      <Text style={styles.rackText}>{rackItem.rack}</Text>
                    </View>
                    <View style={styles.rackBox}>
                      <Text style={styles.rackLabel}>{rackItem.label}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeRack(index)}>
                      <Feather name="x" size={16} color="#6F7C97" />
                    </TouchableOpacity>
                  </View>
                ))}

                {/* Add New Rack */}
                <View style={styles.addRackSection}>
                  <View style={styles.rackItem}>
                    <View
                      ref={getContainerRef(5)}
                      onLayout={e => handleContainerLayout(5, e)}
                      style={styles.rackBox}>
                      <TextInput
                        ref={getInputRef(5)}
                        style={styles.rackInput}
                        value={newRack}
                        onChangeText={setNewRack}
                        placeholder="Enter Racks"
                        placeholderTextColor={'#8F939E'}
                        returnKeyType="next"
                        blurOnSubmit={false}
                        onFocus={() => handleInputFocus(5)}
                        onSubmitEditing={() => handleSubmitEditing(5, 6, 'next')}
                      />
                    </View>
                    <View
                      ref={getContainerRef(6)}
                      onLayout={e => handleContainerLayout(6, e)}
                      style={styles.rackBox}>
                      <TextInput
                        ref={getInputRef(6)}
                        style={styles.rackInput}
                        value={newLabel}
                        onChangeText={setNewLabel}
                        placeholder="Enter Label"
                        placeholderTextColor={'#8F939E'}
                        returnKeyType="done"
                        blurOnSubmit={true}
                        onFocus={() => handleInputFocus(6)}
                        onSubmitEditing={() => {
                          Keyboard.dismiss();
                          addRack();
                        }}
                      />
                    </View>
                    <TouchableOpacity
                      style={styles.addButton}
                      onPress={addRack}>
                      <Feather name="plus" size={16} color="#6F7C97" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.formSection}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Narration</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    value={narration}
                    onChangeText={setNarration}
                    placeholder="Enter Narration"
                    placeholderTextColor={'#8F939E'}
                    multiline
                    numberOfLines={3}
                  />
                </View>
              </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.saveButton,
            saveStatus === 'saving' && styles.savingButton,
            saveStatus === 'saved' && styles.savedButton,
          ]}
          onPress={handleSave}
          disabled={saveStatus === 'saving'}>
          {saveStatus === 'saving' ? (
            <>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={styles.saveButtonText}>Saving...</Text>
            </>
          ) : saveStatus === 'saved' ? (
            <>
              <Icon name="check" size={16} color={Colors.white} />
              <Text style={styles.saveButtonText}>Saved</Text>
            </>
          ) : (
            <Text style={styles.saveButtonText}>Save</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  formSection: {
    // marginBottom: 10,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1A1A',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  rackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  rackBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 50,
    justifyContent: 'center',
  },
  rackInput: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1A1A',
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
  },
  rackText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  rackLabel: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  removeButton: {
    padding: 4,
  },
  addRackSection: {
    marginTop: 8,
  },
  addButton: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#07624C',
    gap: 8,
  },
  savingButton: {
    backgroundColor: '#07624C',
  },
  savedButton: {
    backgroundColor: '#07624C',
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 4,
    marginLeft: 4,
  },
  required: {
    color: '#EF4444',
    fontWeight: '400',
  },
});

export default AddWarehouseModal;
