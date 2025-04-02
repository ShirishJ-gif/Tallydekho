import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import {Button} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';
import CustomSwitch from '../common/CustomSwitch';
import Summary from './Summary';
import CustomDatePicker from './CustomDatePicker';

const LogisticsForm = () => {
  const [logisticsType, setLogisticsType] = useState('Select Logistic Type');
  const [logisticsCost, setLogisticsCost] = useState('5000');
  const [taxOnLogistics, setTaxOnLogistics] = useState(true);
  const [taxType, setTaxType] = useState('₹5,000');
  const [paymentTerms, setPaymentTerms] = useState('Choose terms');
  const [remarks, setRemarks] = useState('');
  const [quantity, setQuantity] = useState(5000);
  const [value, setValue] = useState('');

  const unitPrice = 5000;

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [options, setOptions] = useState([]);

  const openModal = type => {
    let modalOptions = [];
    switch (type) {
      case 'logistics':
        modalOptions = ['Air', 'Sea', 'Land'];
        break;
      case 'tax':
        modalOptions = ['₹5,000', '₹10,000'];
        break;
      case 'payment':
        modalOptions = ['Net 30 Days', 'Advance Payment'];
        break;
      default:
        return;
    }
    setOptions(modalOptions);
    setModalType(type);
    setModalVisible(true);
  };

  const handleSelection = item => {
    if (modalType === 'logistics') {
      setLogisticsType(item);
    } else if (modalType === 'tax') {
      setTaxType(item);
    } else if (modalType === 'payment') {
      setPaymentTerms(item);
    }
    setModalVisible(false);
  };

  return (
    <View style={styles.mainContainer}>
      {/* Logistics Section */}
      <View style={styles.container}>
        <Text style={styles.label}>Logistics</Text>

        <Text style={styles.subLabel}>Logistic Type</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => openModal('logistics')}>
          <Text style={styles.logisticstype}>{logisticsType}</Text>
        </TouchableOpacity>

        <Text style={styles.subLabel}>Logistics/Shipping Costs</Text>

        {['INR'].map((tax, index) => (
          <View key={index} style={styles.taxContainer}>
            {/* Tax Name with Vertical Line */}
            <View style={styles.taxLabelContainer}>
              <Text style={styles.taxText}>{tax}</Text>
              <Feather name="chevron-down" size={24} color="#8F939E" />
            </View>

            {/* Tax Amount */}
            <Text style={styles.taxValue}>₹{unitPrice.toLocaleString()}</Text>
          </View>
        ))}

        <View style={styles.switchRow}>
          <CustomSwitch></CustomSwitch>
          <Text style={styles.taxonlogistics}>Tax on Logistics</Text>
        </View>

        <View style={styles.row}>
          {/* Quantity Section */}
          <View>
            <Text style={styles.subLabel}>Select Tax Type</Text>
            <View style={styles.quantityContainer}>
              <Text style={styles.quantityText}>{quantity}</Text>

              <Feather name="chevron-down" size={24} color="#8F939E" />
            </View>
          </View>

          {/* Unit Price Section */}
          <View>
            <Text style={styles.subLabel}>Amount</Text>
            <View style={styles.AmountContainer}>
              <Text style={styles.AmountText}>
                ₹{unitPrice.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>
        <View>
          <Text style={styles.subLabel}> Purchase Ref number</Text>
          <View style={styles.Textcontainer}>
            <TextInput
              style={styles.input}
              placeholder="Reference number"
              placeholderTextColor="#999"
              secureTextEntry={true} // Mask input (like a password field)
              value={value}
              onChangeText={setValue}
            />
          </View>

          <View>
            <Text style={styles.subLabel}>Due date</Text>
          </View>
          <CustomDatePicker></CustomDatePicker>
          <View style={styles.switchRow}>
            <CustomSwitch></CustomSwitch>
            <Text style={styles.taxonlogistics}>Custom due date</Text>
          </View>
        </View>
      </View>
      <Summary></Summary>

      {/* Remarks and Payment Terms Section */}
      <View style={styles.container}>
        <Text style={styles.label}>Remarks and Payment Terms</Text>

        <Text style={styles.subLabel}>Payment Terms</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => openModal('payment')}>
          <Text style={styles.paymentTerms}>{paymentTerms}</Text>
        </TouchableOpacity>
        {/* <Text style={styles.subLabel}>Narration/Remarks</Text>
                <TextInput
                  style={styles.textArea}
                  placeholder="Describe the item or service, including quantity, rate, and any special notes."
                  value={remarks}
                  onChangeText={setRemarks}
                  multiline
                /> */}

        <Button
          mode="contained"
          style={styles.submitButton}
          onPress={() => console.log('Form Submitted')}>
          Next
        </Button>
      </View>

      {/* Submit Button */}

      {/* Custom Dropdown Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <FlatList
              data={options}
              keyExtractor={item => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => handleSelection(item)}>
                  <Text style={styles.modalText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <Button onPress={() => setModalVisible(false)}>Cancel</Button>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    marginTop: 10,
  },
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    marginTop: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subLabel: {
    fontSize: 12,
    marginTop: 8,
    color: '#8F939E',
  },
  Textcontainer: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
  },
  input: {
    fontSize: 16,
    color: '#333',
  },
  dropdown: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 8,
    marginTop: 8,
  },
  taxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#F0EFF4',
  },
  taxLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '20%',
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#F0EFF4',
  },
  taxTextWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taxText: {
    color: '#16C47F',
    fontWeight: 'bold',
    paddingRight: 5,
  },
  taxValue: {
    fontSize: 14,
    fontWeight: '600',
    paddingLeft: 10,
    color: '#8F939E',
  },
  logisticstype: {
    color: '#8F939E',
  },
  paymentTerms: {
    color: '#8F939E',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  taxonlogistics: {
    marginLeft: 10,
    fontSize: 12,
    color: '#8F939E',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    height: 80,
  },
  submitButton: {
    marginTop: 10,
    backgroundColor: '#0f5132',
    padding: 4,
    borderRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: 250,
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  modalItem: {
    paddingVertical: 10,
    width: '100%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    width: 155,
    height: 50,
    marginTop: 5,
  },
  quantityText: {fontSize: 16, marginHorizontal: 10, color: '#8F939E'},
  AmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ECEFF7',
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#F0EFF4',
    width: 155,
    height: 50,
    marginTop: 5,
  },
  AmountText: {fontSize: 16, color: '#8F939E'},
  subLabel: {
    fontSize: 12,
    marginTop: 8,
    color: '#8F939E',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#F0EFF4',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    height: 80,
  },
});

export default LogisticsForm;
