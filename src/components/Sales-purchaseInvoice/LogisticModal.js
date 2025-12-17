import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomAnimatedModal from '../common/CustomAnimatedModal';
import InvoicesModalStyles from '../../utils/InvoicesModalStyles';
 
const logisticTypes = ['Courier', 'Transport', 'Freight', 'Custom'];
const taxOptions = [
  'Single Tax Rate',
  'Applied to All Logistics Entries',
  'Excluded from Logistics',
  'Included in Total Amount',
];
 
const AddLogisticModal = ({visible, onClose, onSave}) => {
  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
 
  const [selectedLogisticType, setSelectedLogisticType] = useState('Purchase');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [amount, setAmount] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [remarks, setRemarks] = useState('');
  const [selectedTax, setSelectedTax] = useState('');
  const [showTaxDropdown, setShowTaxDropdown] = useState(false);
 
  // Keyboard event listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );
 
    return () => {
      keyboardDidHideListener?.remove();
      keyboardDidShowListener?.remove();
    };
  }, []);
 
  const handleSave = () => {
    const logisticsData = {
      logisticsCenter: selectedLogisticType,
      amount,
      trackingNo: trackingNumber,
      taxRate: selectedTax,
      remarks,
    };
 
    if (onSave) {
      onSave(logisticsData);
    }
 
    // Reset form
    setAmount('');
    setTrackingNumber('');
    setRemarks('');
    setSelectedLogisticType('Purchase');
    setSelectedTax('');
    onClose();
  };
 
  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={onClose}
      title="Add Logistic"
      scrollable={false}
      maxHeight={isKeyboardVisible ? '90%' : (showTaxDropdown ? '87%' : '66%')}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        style={{}}>
        <Text style={InvoicesModalStyles.subtext}>
          Fill The Form For Information
        </Text>

        <ScrollView
          style={[InvoicesModalStyles.content, {marginTop: 4}]}
          contentContainerStyle={[
            InvoicesModalStyles.scrollContent,
            isKeyboardVisible && styles.keyboardPadding,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}>
          {/* Logistics Type */}
          <Text style={InvoicesModalStyles.label}>Logistics Type</Text>
          <TouchableOpacity
            style={InvoicesModalStyles.dropdownInput}
            onPress={() => setShowTypeDropdown(!showTypeDropdown)}>
            <Text style={InvoicesModalStyles.dropdownText}>
              {selectedLogisticType}
            </Text>
            <Icon name="chevron-down" size={20} color="#888" />
          </TouchableOpacity>
          {showTypeDropdown && (
            <View style={InvoicesModalStyles.dropdownList}>
              {logisticTypes.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={InvoicesModalStyles.dropdownItem}
                  onPress={() => {
                    setSelectedLogisticType(item);
                    setShowTypeDropdown(false);
                  }}>
                  <Icon
                    name="cube-outline"
                    size={18}
                    color="#333"
                    style={{marginRight: 10}}
                  />
                  <Text style={InvoicesModalStyles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Amount and Tracking */}
          <View style={InvoicesModalStyles.row}>
            <View style={{flex: 1}}>
              <Text style={InvoicesModalStyles.label}>Amount</Text>
              <TextInput
                style={InvoicesModalStyles.input}
                placeholder="122"
                placeholderTextColor="#8F939E"
                value={amount}
                keyboardType="numeric"
                onChangeText={setAmount}
              />
            </View>
            <View style={{flex: 1}}>
              <Text style={InvoicesModalStyles.label}>
                Tracking Number <Text style={{color: 'red'}}>*</Text> (Optional)
              </Text>
              <TextInput
                style={InvoicesModalStyles.input}
                placeholder="108643216874"
                keyboardType="numeric"
                placeholderTextColor="#8F939E"
                value={trackingNumber}
                onChangeText={setTrackingNumber}
              />
            </View>
          </View>

          {/* Remarks */}
          <Text style={InvoicesModalStyles.label}>
            Remarks <Text style={{color: 'red'}}>*</Text> (Optional)
          </Text>
          <TextInput
            style={InvoicesModalStyles.input}
            placeholder="-"
            placeholderTextColor="#8F939E"
            value={remarks}
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
            onChangeText={setRemarks}
          />

          <Text style={InvoicesModalStyles.label}>Tax on Logistics</Text>
          <TouchableOpacity
            style={InvoicesModalStyles.dropdownInput}
            onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
            <Text style={InvoicesModalStyles.dropdownText}>
              {selectedTax || 'Applied to All Logistics Entries'}
            </Text>
            <Icon name="chevron-down" size={20} color="#888" />
          </TouchableOpacity>

          {showTaxDropdown && (
            <View style={InvoicesModalStyles.dropdownList}>
              {taxOptions.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[InvoicesModalStyles.dropdownItem, {paddingLeft: 12}]}
                  onPress={() => {
                    setSelectedTax(item);
                    setShowTaxDropdown(false);
                  }}>
                  <Text style={InvoicesModalStyles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <View style={styles.bottomSpacer} />
        </ScrollView>
        {!isKeyboardVisible && (
          <View style={styles.buttonsRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={handleSave}>
              <Text style={styles.primaryText}>Save & Use</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              activeOpacity={0.85}
              onPress={onClose}>
              <Text style={styles.secondaryText}>Save</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </CustomAnimatedModal>
  );
};
 
const styles = StyleSheet.create({
  buttonsRow: {
    flexDirection: 'column',
    gap: 12,
    marginTop: 12,
  },
  primaryButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#F7F9FC',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#041B29',
    fontSize: 16,
    fontWeight: '600',
  },
  keyboardPadding: {
    paddingBottom: Platform.OS === 'ios' ? 220 : 1,
  },
  bottomSpacer: {
    height: 1,
  },
});

export default AddLogisticModal;
 
 