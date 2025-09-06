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
  // Product and Warehouse States
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);

  // Quantity and Pricing States
  const [quantity, setQuantity] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('KG');
  const [unitPrice, setUnitPrice] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [narration, setNarration] = useState('');

  // Dropdown Visibility States
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const productOptions = [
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
  ];
  const unitOptions = ['KG', 'Litre', 'Box'];
  const currencyOptions = ['INR', 'USD', 'EUR'];

  const resetForm = () => {
    setProductSearchQuery('');
    setQuantity('');
    setSelectedUnit('KG');
    setUnitPrice('');
    setSelectedCurrency('INR');
    setNarration('');
    setIsProductDropdownOpen(false);
    setIsUnitDropdownOpen(false);
    setIsCurrencyDropdownOpen(false);
    setFilteredProducts([]);
  };

  const handleSave = () => {
    const data = {
      productName: productSearchQuery,
      quantity,
      unit: selectedUnit,
      unitPrice,
      currency: selectedCurrency,
      narration,
    };
    onSave?.(data);
    resetForm();
    onClose();
  };

  const handleProductSearch = text => {
    setProductSearchQuery(text);
    if (text.length >= 2) {
      const filtered = productOptions.filter(p =>
        p.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredProducts(filtered);
      setIsProductDropdownOpen(true);
    } else {
      setIsProductDropdownOpen(false);
    }
  };

  const selectProduct = product => {
    setProductSearchQuery(product);
    setTimeout(() => {
      setIsProductDropdownOpen(false);
      Keyboard.dismiss();
    }, 50); // allows UI to process input update
  };
  

  const renderDropdownTrigger = (selectedValue, isOpen, setOpen) => (
    <TouchableOpacity
      style={styles.modernDropdownTrigger}
      onPress={() => setOpen(!isOpen)}
      activeOpacity={0.7}>
      <Text style={styles.modernDropdownText}>{selectedValue}</Text>
      <Icon
        name="chevron-down-outline"
        size={16}
        color="#6B7280"
        style={isOpen && {transform: [{rotate: '180deg'}]}}
      />
    </TouchableOpacity>
  );

  const renderInputWithDropdown = (
    label,
    placeholder,
    value,
    onChange,
    dropdownItems,
    selectedValue,
    onSelect,
    isOpen,
    setOpen,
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
          onChangeText={onChange}
        />
        <View style={styles.verticalDivider} />
        {renderDropdownTrigger(selectedValue, isOpen, setOpen)}
      </View>
      {isOpen && (
        <View style={styles.modernDropdownMenu}>
          {dropdownItems.map((item, idx) => (
            <TouchableOpacity
              key={item + idx}
              style={styles.modernDropdownItem}
              onPress={() => {
                onSelect(item);
                setOpen(false);
              }}
              activeOpacity={0.6}>
              <Text
                style={[
                  styles.modernDropdownItemText,
                  selectedValue === item &&
                    styles.modernDropdownItemTextSelected,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose} // Android back button
    >
      {/* 1) tappable backdrop */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <TouchableWithoutFeedback>
          <View style={styles.modal}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text style={styles.header}>Add Dispatch Items</Text>
                <TouchableOpacity onPress={onClose}>
                  <Icon name="close" color="#6F7C97" size={26} />
                </TouchableOpacity>
              </View>

              <Text style={styles.subtext}>Fill The Form For Information</Text>

              {/* Product Search */}
              <View>
                <Text style={styles.label}>Product Name</Text>
                <View style={styles.inputWithIcon}>
                  <Icon name="search" size={20} style={styles.iconLeft} />
                  <TextInput
                    value={productSearchQuery}
                    placeholder="Search Product"
                    placeholderTextColor="#8F939E"
                    style={[styles.input1, {paddingLeft: 24}]}
                    onChangeText={handleProductSearch}
                  />
                </View>
                {isProductDropdownOpen && filteredProducts.length > 0 && (
                  <View style={styles.dropdownList}>
                    {filteredProducts.map((p, i) => (
                      <TouchableOpacity
                        key={p + i}
                        style={styles.dropdownItem}
                        onPress={() => selectProduct(p)}
                        activeOpacity={0.6}>
                        <Text style={styles.dropdownText}>{p}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* QTY & Unit / Unit Price & Currency */}
              <View style={styles.row}>
                {renderInputWithDropdown(
                  'QTY. & Unit',
                  '199',
                  quantity,
                  setQuantity,
                  unitOptions,
                  selectedUnit,
                  setSelectedUnit,
                  isUnitDropdownOpen,
                  setIsUnitDropdownOpen,
                )}
                {renderInputWithDropdown(
                  'Unit Price',
                  '₹5,000',
                  unitPrice,
                  setUnitPrice,
                  currencyOptions,
                  selectedCurrency,
                  setSelectedCurrency,
                  isCurrencyDropdownOpen,
                  setIsCurrencyDropdownOpen,
                )}
              </View>

              {/* Narration */}
              <View style={styles.field}>
                <Text style={styles.label}>Narration/Notes</Text>
                <TextInput
                  style={[styles.input, {height: 80}]}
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
          onPress={handleSave}
          buttonText="Save"
          buttonColor="#07624C"
          textColor="#FFFFFF"
        />
      </KeyboardAvoidingView>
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
    paddingBottom: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '100%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtext: {
    color: 'gray',
    marginBottom: 16,
    marginTop: 4,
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
  input1: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  smallInput: {
    flex: 1,
    minWidth: '45%',
    marginHorizontal: 4,
    marginVertical: 2,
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
  // Modern Dropdown Styles
  modernDropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  modernDropdownText: {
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
  modernDropdownMenu: {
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
    overflow: 'hidden',
  },
  modernDropdownMenuTypeB: {
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    zIndex: 1000,
    overflow: 'hidden',
  },

  modernDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  modernDropdownItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modernDropdownItemText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  modernDropdownItemTextSelected: {
    color: '374151',
    fontWeight: '600',
  },
  dropdownItem: {
    padding: 12,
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
  dropdownList: {
    backgroundColor: '#fff',
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 4,
  },
  dropdownText: {
    color: '#333',
    fontSize: 14,
  },
});

export default AddDispatchModal;
