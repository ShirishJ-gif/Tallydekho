import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const BillingDetailsModal = ({visible, onClose, onSubmit}) => {
  const [submitState, setSubmitState] = useState('submit'); // 'submit', 'process', 'done'
  const [formData, setFormData] = useState({
    name: 'Party A',
    email: '',
    mobile: '',
    companyName: '',
    states: '',
    gstNumber: '',
    address: '',
  });

  const [showStatesDropdown, setShowStatesDropdown] = useState(false);

  const states = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
  ];

  const handleSubmit = async () => {
    setSubmitState('process');

    // Simulate API call
    setTimeout(() => {
      setSubmitState('done');

      // Reset to 'submit' after 2 seconds
      setTimeout(() => {
        setSubmitState('submit');
        onClose();
      }, 2000);
    }, 1500);
  };

  const updateFormData = (key, value) => {
    setFormData(prev => ({...prev, [key]: value}));
  };

  const handleStateSelect = state => {
    updateFormData('states', state);
    setShowStatesDropdown(false);
  };

  const getSubmitButtonContent = () => {
    switch (submitState) {
      case 'process':
        return (
          <>
            <Icon
              name="loader"
              size={16}
              color={Colors.white}
              style={styles.spinningIcon}
            />
            <Text style={styles.submitButtonText}>Process</Text>
          </>
        );
      case 'done':
        return (
          <>
            <Icon name="check" size={16} color={Colors.white} />
            <Text style={styles.submitButtonText}>Done</Text>
          </>
        );
      default:
        return <Text style={styles.submitButtonText}>Submit</Text>;
    }
  };

  const getSubmitButtonStyle = () => {
    switch (submitState) {
      case 'process':
        return [styles.submitButton, styles.processButton];
      case 'done':
        return [styles.submitButton, styles.doneButton];
      default:
        return styles.submitButton;
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.headerText}>
              <Text style={styles.modalTitle}>Billing Details</Text>
              <Text style={styles.modalSubtitle}>
                Fill The Form For Information
              </Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Icon name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Personal Information */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.name}
                  onChangeText={text => updateFormData('name', text)}
                  placeholder="Enter name"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* Email and Mobile in same row */}
              <View style={styles.rowContainer}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <Text style={styles.label}>Email</Text>
                  <TextInput
                    style={styles.textInput}
                    value={formData.email}
                    onChangeText={text => updateFormData('email', text)}
                    placeholder="Enter email address"
                    placeholderTextColor="#8F939E"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <Text style={styles.label}>Mobile number</Text>
                  <TextInput
                    style={styles.textInput}
                    value={formData.mobile}
                    onChangeText={text => updateFormData('mobile', text)}
                    placeholder="Enter phone number"
                    placeholderTextColor="#8F939E"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>
            </View>

            {/* Company Information */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                COMPANY INFORMATION (OPTIONAL)
              </Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Company Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={formData.companyName}
                  onChangeText={text => updateFormData('companyName', text)}
                  placeholder="Enter company name"
                  placeholderTextColor="#8F939E"
                />
              </View>

              {/* States and GST Number in same row */}
              <View style={styles.rowContainer}>
                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <Text style={styles.label}>States *(compulsory)</Text>
                  <TouchableOpacity
                    style={styles.dropdownInput}
                    onPress={() => setShowStatesDropdown(!showStatesDropdown)}>
                    <Text
                      style={[
                        styles.dropdownText,
                        !formData.states && styles.placeholderText,
                      ]}>
                      {formData.states || 'States'}
                    </Text>
                    <Icon
                      name={showStatesDropdown ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color="#667085"
                    />
                  </TouchableOpacity>

                  {showStatesDropdown && (
                    <View style={styles.dropdownOptions}>
                      <ScrollView
                        showsVerticalScrollIndicator={false}
                        nestedScrollEnabled={true}
                        maxHeight={200}>
                        {states.map((state, index) => (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.dropdownOption,
                              formData.states === state &&
                                styles.selectedOption,
                            ]}
                            onPress={() => handleStateSelect(state)}>
                            <Text
                              style={[
                                styles.dropdownOptionText,
                                formData.states === state &&
                                  styles.selectedOptionText,
                              ]}>
                              {state}
                            </Text>
                            {formData.states === state && (
                              <Icon name="check" size={16} color="#10B981" />
                            )}
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>

                <View style={[styles.inputGroup, styles.halfWidth]}>
                  <Text style={styles.label}>GST Number</Text>
                  <TextInput
                    style={styles.textInput}
                    value={formData.gstNumber}
                    onChangeText={text => updateFormData('gstNumber', text)}
                    placeholder="Enter GST number"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={[styles.textInput, styles.multilineInput]}
                  value={formData.address}
                  onChangeText={text => updateFormData('address', text)}
                  placeholder="Enter address"
                  placeholderTextColor="#8F939E"
                  multiline
                  numberOfLines={3}
                />
              </View>
            </View>
          </ScrollView>

          {/* Submit Button */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={getSubmitButtonStyle()}
              onPress={handleSubmit}
              disabled={submitState === 'process'}>
              {getSubmitButtonContent()}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  headerText: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#8F939E',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
  },
  section: {
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#494D58',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8F939E',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#111827',
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  dropdownOptions: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    marginTop: 4,
    maxHeight: 200,
  },
  dropdownOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectedOption: {
    backgroundColor: '#F0F9FF',
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#374151',
  },
  selectedOptionText: {
    color: '#10B981',
    fontWeight: '500',
  },
  buttonContainer: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F3F4',
    backgroundColor: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#07624C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 20,
  },
  processButton: {
    backgroundColor: '#059669',
  },
  doneButton: {
    backgroundColor: '#059669',
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  spinningIcon: {
    // Add rotation animation if needed
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  halfWidth: {
    flex: 1,
  },
});

export default BillingDetailsModal;
