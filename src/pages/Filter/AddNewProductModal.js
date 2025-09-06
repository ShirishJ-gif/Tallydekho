import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../../components/common/BottomButton';

const ProductEntryModal = ({visible, onClose}) => {
  const [product, setProduct] = useState('');
  const [skuNumber, setSkuNumber] = useState('');
  const [scan, setScan] = useState('');
  const [hsnCode, setHsnCode] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [unitType, setUnitType] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [initialStock, setInitialStock] = useState('');

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.backdrop} onPress={onClose} />
          <View style={styles.container}>
            <View style={styles.dragHandle} />

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.header}>Add New Product</Text>
              <Text style={{fontWeight: '600', color: '#8F939E', fontSize: 12}}>
                Fill the form for information
              </Text>

              <Text style={styles.label}>Product Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Party A"
                placeholderTextColor={'#8F939E'}
                value={product}
                onChangeText={setProduct}
              />
              <Text style={styles.label}>SKU Code </Text>
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                placeholderTextColor={'#8F939E'}
                value={skuNumber}
                onChangeText={setSkuNumber}
              />
              <Text style={styles.label}>Scan</Text>
              <TextInput
                style={styles.input}
                placeholder="Barcode Scan"
                placeholderTextColor={'#8F939E'}
                value={scan}
                onChangeText={setScan}
              />
              <Text style={styles.label}>HSN/SAC Code</Text>
              <TextInput
                style={styles.input}
                placeholder="HSN/SAC Code"
                placeholderTextColor={'#8F939E'}
                value={hsnCode}
                onChangeText={setHsnCode}
              />
              <Text style={styles.label}>Default Unit Price</Text>
              <TextInput
                style={styles.input}
                placeholder="Unit Price"
                placeholderTextColor={'#8F939E'}
                value={unitPrice}
                onChangeText={setUnitPrice}
              />
              <Text style={styles.label}>Unit Type</Text>
              <TextInput
                style={styles.input}
                placeholder="Unit Type"
                placeholderTextColor={'#8F939E'}
                value={unitType}
                onChangeText={setUnitType}
              />
              <Text style={styles.label}>Tax Rate</Text>
              <TextInput
                style={styles.input}
                placeholder="Tax Rate"
                placeholderTextColor={'#8F939E'}
                value={taxRate}
                onChangeText={setTaxRate}
              />
              <Text style={styles.label}>Assign Warehouse</Text>
              <TextInput
                style={styles.input}
                placeholder="Warehouse"
                placeholderTextColor={'#8F939E'}
                value={warehouse}
                onChangeText={setWarehouse}
              />
              <Text style={styles.label}>Initial Stock (Permission Based)</Text>
              <TextInput
                style={styles.input}
                placeholder="Initial Stock"
                placeholderTextColor={'#8F939E'}
                value={initialStock}
                onChangeText={setInitialStock}
              />
            </ScrollView>
          </View>

          <CustomBottomButton
            onPress={() => {
              console.log('Saving product with:', {
                product,
                skuNumber,
                scan,
                hsnCode,
                unitPrice,
                unitType,
                taxRate,
                warehouse,
                initialStock,
              });
            }}
            buttonText="Save & Use"
            buttonColor="#07624C"
            textColor="#FFFFFF"
            showSecondButton={false}
          />
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  backdrop: {
    flex: 1,
  },
  container: {
    backgroundColor: '#F4F8FB',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 14,
    maxHeight: '80%',
  },
  dragHandle: {
    height: 5,
    width: 60,
    backgroundColor: '#ccc',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    marginTop: 15,
    marginBottom: 5,
    fontWeight: '600',
    color: '#8F939E',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
});

export default ProductEntryModal;
