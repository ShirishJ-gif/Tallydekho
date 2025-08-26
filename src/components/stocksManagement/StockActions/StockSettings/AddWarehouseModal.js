import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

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
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Reset state when modal becomes visible
  useEffect(() => {
    if (visible) {
      resetForm();
      setIsSaving(false);
      setIsSaved(false);
    }
  }, [visible]);

  const handleSave = async () => {
    // Removed validation for debugging
    // if (!warehouseCode.trim() || !name.trim()) {
    //   return;
    // }

    setIsSaving(true);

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

    // Simulate API call - show spinner for 5 seconds
    await new Promise(resolve => setTimeout(resolve, 5000));
    setIsSaving(false);
    setIsSaved(true);

    // Call onSave to add warehouse to the list
    if (onSave) {
      onSave(newWarehouse);
    }

    // Modal stays open - user must manually close it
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

  const handleClose = () => {
    if (!isSaving) {
      onClose();
      resetForm();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={handleClose}>
          <View style={styles.overlayTouchable} />
        </TouchableWithoutFeedback>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add Warehouse</Text>
            <TouchableOpacity onPress={handleClose} disabled={isSaving}>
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

          {/* Bottom Actions */}
          <View style={styles.bottomActions}>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              disabled={isSaving || isSaved}>
              {isSaving && (
                <Feather
                  name="loader"
                  size={16}
                  color="#FFFFFF"
                  style={styles.spinner}
                />
              )}
              <Text style={styles.saveButtonText}>
                {isSaving ? 'Saving...' : isSaved ? 'Saved' : 'Save'}
              </Text>
              {isSaved && (
                <View style={styles.checkIconContainer}>
                  <Feather name="check" size={16} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleClose}
              disabled={isSaving}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 12,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  formSection: {
    marginBottom: 10,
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
  bottomActions: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#fff',
    gap: 12,
  },
  saveButton: {
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
  spinner: {
    marginRight: 8,
  },
  overlayTouchable: {
    flex: 1,
  },
  checkIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});

export default AddWarehouseModal;
