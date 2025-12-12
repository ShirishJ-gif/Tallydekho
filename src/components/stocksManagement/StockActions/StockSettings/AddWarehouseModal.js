import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';

const AddWarehouseModal = ({visible, onClose, onSave}) => {
  const [warehouseCode, setWarehouseCode] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [racks, setRacks] = useState(['23 A', 'Bay 12']);
  const [newRack, setNewRack] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [narration, setNarration] = useState('');
  const [saveStatus, setSaveStatus] = useState('save'); // 'save', 'saving', 'saved'

  // Reset state when modal becomes visible
  useEffect(() => {
    if (visible) {
      resetForm();
      setSaveStatus('save');
    }
  }, [visible]);

  const handleSave = async () => {
    // Removed validation for debugging
    // if (!warehouseCode.trim() || !name.trim()) {
    //   return;
    // }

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

  const resetForm = () => {
    setWarehouseCode('');
    setName('');
    setPhoneNumber('');
    setEmail('');
    setAddress('');
    setZipCode('');
    setRacks(['23 A', 'Bay 12']);
    setNewRack('');
    setNewLabel('');
    setNarration('');
  };

  const addRack = () => {
    if (newRack.trim() && newLabel.trim()) {
      setRacks([...racks, `${newRack} ${newLabel}`]);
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
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}>
              <View style={styles.formSection}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Warehouse Code</Text>
                  <TextInput
                    style={styles.input}
                    value={warehouseCode}
                    onChangeText={setWarehouseCode}
                    placeholder="Add Code"
                    placeholderTextColor={'#8F939E'}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Name</Text>
                  <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="Add Name"
                    placeholderTextColor={'#8F939E'}
                  />
                </View>

                <View style={styles.row}>
                  <View style={[styles.inputGroup, {flex: 1}]}>
                    <Text style={styles.label}>Phone Number</Text>
                    <TextInput
                      style={styles.input}
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                      placeholder="Enter Phone number"
                      placeholderTextColor={'#8F939E'}
                      keyboardType="phone-pad"
                    />
                  </View>
                  <View style={[styles.inputGroup, {flex: 1}]}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="Enter Email"
                      placeholderTextColor={'#8F939E'}
                      keyboardType="email-address"
                    />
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
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Zip Code</Text>
                  <TextInput
                    style={styles.input}
                    value={zipCode}
                    onChangeText={setZipCode}
                    placeholder="Zip Code"
                    placeholderTextColor={'#8F939E'}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.formSection}>
                {/* Existing Racks */}
                {racks.map((rack, index) => (
                  <View key={index} style={styles.rackItem}>
                    <Text style={styles.rackText}>{rack}</Text>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeRack(index)}>
                      <Feather name="x" size={16} color="#6F7C97" />
                    </TouchableOpacity>
                  </View>
                ))}

                {/* Add New Rack */}
                <View style={styles.addRackSection}>
                  <View style={styles.row}>
                    <View style={[styles.inputGroup, {flex: 1}]}>
                      <TextInput
                        style={styles.input}
                        value={newRack}
                        onChangeText={setNewRack}
                        placeholder="Enter Racks"
                        placeholderTextColor={'#8F939E'}
                      />
                    </View>
                    <View style={[styles.inputGroup, {flex: 1}]}>
                      <View style={styles.labelInputRow}>
                        <TextInput
                          style={styles.input}
                          value={newLabel}
                          onChangeText={setNewLabel}
                          placeholder="Enter Label"
                          placeholderTextColor={'#8F939E'}
                        />
                        <TouchableOpacity
                          style={styles.addButton}
                          onPress={addRack}>
                          <Feather name="plus" size={16} color="#6F7C97" />
                        </TouchableOpacity>
                      </View>
                    </View>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
  },
  rackText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  removeButton: {
    padding: 4,
  },
  addRackSection: {
    marginTop: 8,
  },
  labelInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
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
    backgroundColor: '#059669',
  },
  savedButton: {
    backgroundColor: '#059669',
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
});

export default AddWarehouseModal;
