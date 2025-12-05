import React, {useState, useEffect} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../common/BottomButton';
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
    <>
      <Modal visible={visible} transparent animationType="slide">
        <TouchableOpacity
          style={InvoicesModalStyles.modalOverlay}
          activeOpacity={1}
          onPress={onClose}>
          <View
            style={[
              InvoicesModalStyles.modalContainer,
              {
                flex: 1,
                maxHeight: showTaxDropdown ? '87%' : '66%',
              },
            ]}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={e => e.stopPropagation()}
              style={{flex: 1}}>
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{flex: 1}}>
                <View style={InvoicesModalStyles.header}>
                  <Text style={InvoicesModalStyles.headerTitle}>
                    Add Logistic
                  </Text>
                  <TouchableOpacity
                    onPress={onClose}
                    style={InvoicesModalStyles.closeButton}>
                    <Icon name="close" color={'#6F7C97'} size={26} />
                  </TouchableOpacity>
                </View>
 
                <Text style={InvoicesModalStyles.subtext}>
                  Fill The Form For Information
                </Text>
 
                <ScrollView
                  style={[InvoicesModalStyles.content, {marginTop: 4}]}
                  contentContainerStyle={InvoicesModalStyles.scrollContent}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled">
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
                          <Text style={InvoicesModalStyles.dropdownText}>
                            {item}
                          </Text>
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
                        Tracking Number <Text style={{color: 'red'}}>*</Text>{' '}
                        (Optional)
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
                    style={[InvoicesModalStyles.input, {height: 45}]}
                    placeholder="-"
                    placeholderTextColor="#8F939E"
                    value={remarks}
                    multiline
                    onChangeText={setRemarks}
                  />
 
                  <Text style={InvoicesModalStyles.label}>
                    Tax on Logistics
                  </Text>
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
                          style={[
                            InvoicesModalStyles.dropdownItem,
                            {paddingLeft: 12},
                          ]}
                          onPress={() => {
                            setSelectedTax(item);
                            setShowTaxDropdown(false);
                          }}>
                          <Text style={InvoicesModalStyles.dropdownText}>
                            {item}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </ScrollView>
                {!isKeyboardVisible && (
                  <CustomBottomButton
                    onSecondPress={onClose}
                    buttonText="Save & Use"
                    buttonColor="#07624C"
                    textColor="#FFFFFF"
                    showSecondButton={true}
                    secondButtonText="Save"
                    secondButtonColor="#F7F9FC"
                    onPress={handleSave}
                  />
                )}
              </KeyboardAvoidingView>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};
 
const styles = StyleSheet.create({
  // All styles moved to InvoicesModalStyles.js
});
 
export default AddLogisticModal;
 
 