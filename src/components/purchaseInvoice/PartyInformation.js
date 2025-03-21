import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Modal,
  KeyboardAvoidingView
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';

const PartyInformation = () => {
  const [entryMode, setEntryMode] = useState('Regular');
  const [selectedCustomer, setSelectedCustomer] = useState('Vendor A');
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Party Information</Text>
      <Text style={styles.sectionsubTitle}>Entry mode</Text>

      {/* Entry Mode Selection */}
      <View style={styles.entryModeContainer}>
        {['Regular', 'Optional'].map(mode => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.entryMode,
              entryMode === mode && styles.selectedMode,
            ]}
            onPress={() => setEntryMode(mode)}>
            <RadioButton
              value={mode}
              color="#16C47F"
              status={entryMode === mode ? 'checked' : 'unchecked'}
              onPress={() => setEntryMode(mode)}
            />
            <Text style={styles.entryModeText}>{mode}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.name}>Vendor Name</Text>
      {/* Customer Name Modal Trigger */}
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setModalVisible(true)}>
        <View style={styles.selectedCustomerContainer}>
          <Text style={styles.selectedCustomer}>{selectedCustomer}</Text>
        </View>
        <Feather name="chevron-down" size={24} color="#8F939E" />
      </TouchableOpacity>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Vendor</Text>
            <Text style={styles.modalSubTitle}>Contact Information</Text>
            <TextInput
              style={styles.input}
              placeholder="Contact person name"
              placeholderTextColor="#8F939E"
            />
            <TextInput
              style={styles.input}
              placeholder="Phone number"
              placeholderTextColor="#8F939E"
            />
            <Text style={styles.modalSubTitle}>GSTIN</Text>
            <TextInput
              style={styles.input}
              placeholder="GSTIN"
              placeholderTextColor="#8F939E"
            />
            <Text style={styles.modalSubTitle}>Address</Text>
            <TextInput
              style={styles.input}
              placeholder="House/Flat number, street"
              placeholderTextColor="#8F939E"
            />
            <TextInput
              style={styles.input}
              placeholder="City"
              placeholderTextColor="#8F939E"
            />
            {/* Country Input with Chevron */}
            <View style={styles.inputWithIcon}>
              <TextInput
                style={[{flex: 1}]}
                placeholder="Country"
                placeholderTextColor="#8F939E"
              />
              <Feather name="chevron-down" size={20} color="#8F939E" />
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.addButtonText}>Add Vendor</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  name: {
    color: '#8F939E',
    marginTop: 5,
    marginBottom: 5,
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 0,
  },
  sectionsubTitle: {
    marginBottom: 10,
    fontSize: 12,
    color: '#8F939E',
  },
  entryModeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  entryMode: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 5,
    width: '48%',
  },
  selectedMode: {
    borderColor: '#F0EFF4',
    backgroundColor: '#fff',
  },
  entryModeText: {
    marginLeft: 5,
    fontSize: 14,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10,
    borderColor: '#F0EFF4',
  },
  selectedCustomerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedCustomer: {
    fontSize: 16,
    color: '#8F939E',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end', // Aligns modal to bottom
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
    maxHeight: '70%', // Restrict height to 80% of screen
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalSubTitle: {
    fontSize: 12,
    marginBottom: 10,
    color: '#8F939E',
  },
  input: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    color: '#8F939E',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#07624C',
    padding: 15,
    borderRadius: 5,
  },
  addButtonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
});

export default PartyInformation;
