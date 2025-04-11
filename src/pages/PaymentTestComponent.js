import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // For icons
import Colors from '../utils/Colors';

const PaymentScreen = () => {
  // State for form data
  const [formData, setFormData] = useState({
    date: '01/04/2025', // Simulated date
    currency: 'INR',
    amount: '5000',
    paymentDate: '01/04/2025', // Simulated payment date
    paymentMethod: 'Cash',
    selectedBank: null,
    chequeNumber: '',
  });

  // State for modal visibility and temporary selections
  const [showDateModal, setShowDateModal] = useState(false);
  const [showPaymentDateModal, setShowPaymentDateModal] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [tempDate, setTempDate] = useState('');

  // Sample data for dropdowns
  const currencies = ['INR', 'USD', 'GBP'];
  const paymentMethods = [
    'Cash',
    'Credit Card',
    'Bank Transfer',
    'Bank Cheque',
  ];
  const banks = [
    'Kotak Mahindra Bank',
    'Standard Chartered',
    'Union Bank of India',
    'SBI',
  ];

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData({...formData, [field]: value});
  };

  // Handle date selection
  const handleDateConfirm = field => {
    if (tempDate) {
      handleInputChange(field, tempDate);
    }
    setShowDateModal(false);
    setShowPaymentDateModal(false);
    setTempDate('');
  };

  // Custom Dropdown Component
  const CustomDropdown = ({value, placeholder, onPress, style}) => (
    <TouchableOpacity style={[styles.dropdown, style]} onPress={onPress}>
      <Text style={styles.dropdownText}>{value || placeholder}</Text>
      <Icon name="chevron-down" size={20} color="#666" style={styles.chevron} />
    </TouchableOpacity>
  );

  // Bank selection component
  const renderBankSelection = () => (
    <>
      <Text style={styles.label}>Select Bank</Text>
      <CustomDropdown
        value={formData.selectedBank}
        placeholder="Select Bank"
        onPress={() => setShowBankModal(true)}
      />
      <Modal visible={showBankModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Bank</Text>
            {banks.map((bank, index) => (
              <TouchableOpacity
                key={index}
                style={styles.modalOption}
                onPress={() => {
                  handleInputChange('selectedBank', bank);
                  setShowBankModal(false);
                }}>
                <Text style={styles.modalOptionText}>{bank}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => setShowBankModal(false)}
              style={styles.modalCancelButton}>
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Text style={styles.label}>Cheque Number</Text>
      <TextInput
        style={styles.input}
        placeholder="**********"
        value={formData.chequeNumber}
        onChangeText={text => handleInputChange('chequeNumber', text)}
        keyboardType="numeric"
      />
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Payment Section */}
        <Text style={styles.sectionTitle}>Payment</Text>

        {/* Date */}
        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          style={styles.dateInput}
          onPress={() => setShowDateModal(true)}>
          <Icon
            name="calendar-today"
            size={20}
            color="#666"
            style={styles.icon}
          />
          <Text style={styles.dateText}>{formData.date}</Text>
          <Icon
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.chevron}
          />
        </TouchableOpacity>

        {/* Date Modal */}
        <Modal visible={showDateModal} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Date</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="DD/MM/YYYY"
                value={tempDate}
                onChangeText={setTempDate}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  onPress={() => setShowDateModal(false)}
                  style={styles.modalButton}>
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDateConfirm('date')}
                  style={[styles.modalButton, styles.confirmButton]}>
                  <Text style={[styles.modalButtonText, {color: Colors.white}]}>
                    Confirm
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Payment Amount */}
        <Text style={styles.label}>Payment Amount</Text>
        <View style={styles.row}>
          <CustomDropdown
            value={formData.currency}
            placeholder="Select Currency"
            onPress={() => setShowCurrencyModal(true)}
            style={{width: 100}}
          />
          <TextInput
            style={[styles.input, styles.amountInput]}
            value={formData.amount}
            onChangeText={text => handleInputChange('amount', text)}
            keyboardType="numeric"
          />
        </View>

        {/* Currency Modal */}
        <Modal visible={showCurrencyModal} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Currency</Text>
              {currencies.map((currency, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalOption}
                  onPress={() => {
                    handleInputChange('currency', currency);
                    setShowCurrencyModal(false);
                  }}>
                  <Text style={styles.modalOptionText}>{currency}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => setShowCurrencyModal(false)}
                style={styles.modalCancelButton}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Payment Date */}
        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          style={styles.dateInput}
          onPress={() => setShowPaymentDateModal(true)}>
          <Icon
            name="calendar-today"
            size={20}
            color="#666"
            style={styles.icon}
          />
          <Text style={styles.dateText}>{formData.paymentDate}</Text>
          <Icon
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.chevron}
          />
        </TouchableOpacity>

        {/* Payment Date Modal */}
        <Modal visible={showPaymentDateModal} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Payment Date</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="DD/MM/YYYY"
                value={tempDate}
                onChangeText={setTempDate}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  onPress={() => setShowPaymentDateModal(false)}
                  style={styles.modalButton}>
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDateConfirm('paymentDate')}
                  style={[styles.modalButton, styles.confirmButton]}>
                  <Text style={[styles.modalButtonText, {color: Colors.white}]}>
                    Confirm
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Payment Method */}
        <Text style={styles.label}>Payment Method</Text>
        <CustomDropdown
          value={formData.paymentMethod}
          placeholder="Select payment method"
          onPress={() => setShowPaymentMethodModal(true)}
        />
        <Modal
          visible={showPaymentMethodModal}
          transparent
          animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>
              {paymentMethods.map((method, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalOption}
                  onPress={() => {
                    handleInputChange('paymentMethod', method);
                    setShowPaymentMethodModal(false);
                  }}>
                  <Text style={styles.modalOptionText}>{method}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => setShowPaymentMethodModal(false)}
                style={styles.modalCancelButton}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Bank Selection for Bank Cheque */}
        {formData.paymentMethod === 'Bank Cheque' && renderBankSelection()}

        {/* Bank Options (for display) */}
        {formData.paymentMethod !== 'Bank Cheque' && (
          <View style={styles.bankOptions}>
            {banks.map((bank, index) => (
              <TouchableOpacity
                key={index}
                style={styles.bankItem}
                onPress={() => handleInputChange('selectedBank', bank)}>
                <View style={styles.radioCircle}>
                  {formData.selectedBank === bank && (
                    <View style={styles.selectedRadio} />
                  )}
                </View>
                <Text style={styles.bankText}>{bank}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundColorPrimary,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: Colors.white,
    marginBottom: 16,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.white,
    marginBottom: 16,
  },
  dateText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.white,
    marginBottom: 16,
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  icon: {
    marginRight: 8,
  },
  chevron: {
    marginLeft: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  amountInput: {
    flex: 1,
    marginLeft: 12,
  },
  bankOptions: {
    marginBottom: 16,
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  bankText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRadio: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    elevation: 5,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  modalInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#333',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginHorizontal: 8,
  },
  confirmButton: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  modalCancelButton: {
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginTop: 16,
  },
  modalButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
});

export default PaymentScreen;
