import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomBottomButton from '../common/BottomButton';

const AddDispatchModal = ({visible, onClose, onSave}) => {
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('KG');
  const [unitPrice, setUnitPrice] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [productSearch, setProductSearch] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [narration, setNarration] = useState('');

  const units = ['KG', 'Litre', 'Box'];
  const currencies = ['INR', 'USD', 'EUR'];
  const productList = [
    'Apple iPhone 14 Pro',
    'Samsung Galaxy S23',
    'Sony WH-1000XM5 Headphones',
    'Dell XPS 13 Laptop',
    'Apple MacBook Air M2',
    'Canon EOS R10 Camera',
    'Nike Air Max 270',
    'Adidas Ultraboost',
    'Logitech MX Master 3 Mouse',
    'HP Envy 6055e Printer',
    'Amazon Echo Dot (5th Gen)',
    'Lenovo ThinkPad X1 Carbon',
    'Bose SoundLink Revolve+',
    'Asus ROG Strix G15',
    'Samsung 4K Smart TV 55"',
    'JBL Flip 6 Bluetooth Speaker',
    'Google Pixel 7',
    'Realme Narzo 60x',
    'Xiaomi Mi Smart Band 7',
    'OnePlus Nord CE 3 Lite',
  ];

  const resetForm = () => {
    setQty('');
    setUnit('KG');
    setUnitPrice('');
    setCurrency('INR');
    setProductSearch('');
    setFilteredProducts([]);
    setShowUnitDropdown(false);
    setShowCurrencyDropdown(false);
    setShowProductDropdown(false);
    setNarration('');
  };

  const handleSaveAndUse = () => {
    const data = {
      productName: productSearch,
      quantity: qty,
      unit,
      unitPrice,
      currency,
      narration,
    };
    onSave?.(data);
    resetForm();
    onClose();
  };

  const handleJustSave = () => {
    const data = {
      productName: productSearch,
      quantity: qty,
      unit,
      unitPrice,
      currency,
      narration,
    };
    onSave?.(data);
    // resetForm();
    onClose();
  };

  const renderDropdown = (
    items,
    selectedValue,
    onSelect,
    showDropdown,
    setShowDropdown,
  ) => (
    <TouchableOpacity
      style={styles.dropdownTrigger}
      onPress={() => setShowDropdown(!showDropdown)}
      activeOpacity={0.7}>
      <Text style={styles.dropdownText}>{selectedValue}</Text>
      <Icon
        name="chevron-down-outline"
        size={16}
        color="#6B7280"
        style={[styles.chevronIcon, showDropdown && styles.chevronRotated]}
      />
    </TouchableOpacity>
  );

  const renderInputWithDropdown = (
    label,
    placeholder,
    value,
    onChangeText,
    dropdownItems,
    selectedDropdown,
    onDropdownSelect,
    showDropdown,
    setShowDropdown,
  ) => (
    <View style={styles.smallInput}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.qtyUnitBox}>
        <TextInput
          style={styles.qtyInput}
          placeholder={placeholder}
          placeholderTextColor="#8F939E"
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
        />
        <View style={styles.verticalDivider} />
        {renderDropdown(
          dropdownItems,
          selectedDropdown,
          onDropdownSelect,
          showDropdown,
          setShowDropdown,
        )}
      </View>
      {showDropdown && (
        <View style={styles.dropdownMenu}>
          {dropdownItems.map((item, index) => (
            <TouchableOpacity
              key={item}
              style={styles.dropdownItem}
              onPress={() => {
                onDropdownSelect(item);
                setShowDropdown(false);
              }}>
              <Text
                style={[
                  styles.dropdownItemText,
                  selectedDropdown === item && styles.selectedItem,
                ]}>
                {item}
              </Text>
              {selectedDropdown === item && (
                <Icon name="checkmark" size={16} color="E5E7EB" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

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
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text style={styles.header}>Add Dispatch Items</Text>
                  <TouchableOpacity onPress={onClose}>
                    <Icon name="close" color={'#6F7C97'} size={26} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.subtext}>
                  Fill The Form For Information
                </Text>

                {/* Product Name */}
                <Text style={styles.label}>Product Name</Text>
                <View style={styles.inputWithIcon}>
                  <Icon name="search" size={20} style={styles.iconLeft} />
                  <TextInput
                    value={productSearch}
                    placeholder="Search Product"
                    placeholderTextColor="#8F939E"
                    style={[styles.input1, {paddingLeft: 20}]}
                    onChangeText={text => {
                      setProductSearch(text);
                      if (text.length >= 2) {
                        const filtered = productList.filter(item =>
                          item.toLowerCase().includes(text.toLowerCase()),
                        );
                        setFilteredProducts(filtered);
                        setShowProductDropdown(true);
                      } else {
                        setShowProductDropdown(false);
                      }
                    }}
                  />
                </View>

                {/* Suggestions */}
                {showProductDropdown && filteredProducts.length > 0 && (
                  <View style={styles.dropdownList}>
                    {filteredProducts.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          setProductSearch(item);
                          setShowProductDropdown(false);
                        }}
                        style={styles.dropdownItem}>
                        <Text style={styles.dropdownItemText}>{item}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Quantity and Unit Price */}
                <View style={styles.row}>
                  {renderInputWithDropdown(
                    'QTY. & Unit',
                    '199',
                    qty,
                    setQty,
                    units,
                    unit,
                    setUnit,
                    showUnitDropdown,
                    setShowUnitDropdown,
                  )}
                  {renderInputWithDropdown(
                    'Unit Price',
                    '₹5,000',
                    unitPrice,
                    setUnitPrice,
                    currencies,
                    currency,
                    setCurrency,
                    showCurrencyDropdown,
                    setShowCurrencyDropdown,
                  )}
                </View>

                {/* Narration */}
                <View style={{marginBottom: 10}}>
                  <Text style={styles.label}>Narration/Notes</Text>
                  <TextInput
                    style={[styles.input, {height: 50}]}
                    multiline
                    placeholder="Enter Notes"
                    placeholderTextColor="#8F939E"
                    value={narration}
                    onChangeText={setNarration}
                  />
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
          <CustomBottomButton
            buttonText="Save & Use"
            secondButtonText="Save"
            showSecondButton={true}
            onPress={handleSaveAndUse}
            onSecondPress={handleJustSave}
            buttonColor="#07624C"
            textColor="#FFFFFF"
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
    paddingHorizontal: 12,
    paddingTop: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 0,
    maxHeight: '85%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtext: {
    color: 'gray',
    marginBottom: 16,
    fontSize: 13,
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '400',
    color: '#8F939E',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 1,
  },
  smallInput: {
    flex: 1,
    minWidth: '45%',
    marginHorizontal: 4,
    marginVertical: 8,
  },
  qtyUnitBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  qtyInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  dropdownText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    marginRight: 8,
  },
  chevronIcon: {
    transform: [{rotate: '0deg'}],
  },
  chevronRotated: {
    transform: [{rotate: '180deg'}],
  },
  dropdownMenu: {
    position: 'absolute',
    top: 85,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 8,
    zIndex: 1000,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#374151',
  },
  selectedItem: {
    fontWeight: 'bold',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingLeft: 20,
    position: 'relative',
  },
  iconLeft: {
    position: 'absolute',
    left: 12,
    color: '#888',
  },
  input1: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 4,
  },
});

export default AddDispatchModal;
