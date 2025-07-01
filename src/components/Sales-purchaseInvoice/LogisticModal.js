import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../common/BottomButton';

const logisticTypes = ['Courier', 'Transport', 'Freight', 'Custom'];
const taxOptions = [
  'Single Tax Rate',
  'Applied to All Logistics Entries',
  'Excluded from Logistics',
  'Included in Total Amount',
];

const AddLogisticModal = ({visible, onClose, onSave}) => {
  const [selectedLogisticType, setSelectedLogisticType] = useState('Purchase');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [amount, setAmount] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [remarks, setRemarks] = useState('');
  const [selectedTax, setSelectedTax] = useState('');
  const [showTaxDropdown, setShowTaxDropdown] = useState(false);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
          onClose();
        }}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modal}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.header}>Add Logistic</Text>
                  <TouchableOpacity onPress={onClose}>
                    <Icon name="close" color={'#6F7C97'} size={26} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.subtext}>
                  Fill The Form For Information
                </Text>

                {/* Logistics Type */}
                <Text style={styles.label}>Logistics Type</Text>
                <TouchableOpacity
                  style={styles.dropdownInput}
                  onPress={() => setShowTypeDropdown(!showTypeDropdown)}>
                  <Text style={styles.dropdownText}>
                    {selectedLogisticType}
                  </Text>
                  <Icon name="chevron-down" size={20} color="#888" />
                </TouchableOpacity>
                {showTypeDropdown && (
                  <View style={styles.dropdownList}>
                    {logisticTypes.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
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
                        <Text style={styles.dropdownText}>{item}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Amount and Tracking */}
                <View style={styles.row}>
                  <View style={{flex: 1}}>
                    <Text style={styles.label}>Amount</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="122"
                      placeholderTextColor="#8F939E"
                      value={amount}
                      keyboardType="numeric"
                      onChangeText={setAmount}
                    />
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.label}>
                      Tracking Number <Text style={{color: 'red'}}>*</Text>{' '}
                      (Optional)
                    </Text>
                    <TextInput
                      style={styles.input}
                      placeholder="108643216874"
                      keyboardType="numeric"
                      placeholderTextColor="#8F939E"
                      value={trackingNumber}
                      onChangeText={setTrackingNumber}
                    />
                  </View>
                </View>

                {/* Remarks */}
                <Text style={styles.label}>
                  Remarks <Text style={{color: 'red'}}>*</Text> (Optional)
                </Text>
                <TextInput
                  style={[styles.input, {height: 60}]}
                  placeholder="-"
                  placeholderTextColor="#8F939E"
                  value={remarks}
                  multiline
                  onChangeText={setRemarks}
                />

                {/* Tax on Logistics */}
                <Text style={styles.label}>Tax on Logistics</Text>
                <TouchableOpacity
                  style={styles.dropdownInput}
                  onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
                  <Text style={styles.dropdownText}>
                    {selectedTax || 'Applied to All Logistics Entries'}
                  </Text>
                  <Icon name="chevron-down" size={20} color="#888" />
                </TouchableOpacity>
                {showTaxDropdown && (
                  <View style={styles.dropdownList}>
                    {taxOptions.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[styles.dropdownItem, {paddingLeft: 12}]}
                        onPress={() => {
                          setSelectedTax(item);
                          setShowTaxDropdown(false);
                        }}>
                        <Text style={styles.dropdownText}>{item}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </ScrollView>

              {/* Bottom Button */}
            </View>
          </TouchableWithoutFeedback>
          <CustomBottomButton
            onSecondPress={onClose}
            buttonText="Save & Use"
            buttonColor="#07624C"
            textColor="#FFFFFF"
            showSecondButton={true}
            secondButtonText="Save"
            onPress={() => {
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
            }}
          />
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '72%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtext: {
    color: 'gray',
    marginBottom: 16,
    fontSize: 13,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border || '#D0D0D0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#FFF',
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: Colors.border || '#D0D0D0',
    borderRadius: 10,
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border || '#D0D0D0',
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 8,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
  },
});

export default AddLogisticModal;
