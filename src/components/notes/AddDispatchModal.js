import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomAnimatedModal from '../common/CustomAnimatedModal';
import InvoicesModalStyles from '../../utils/InvoicesModalStyles';

const AddDispatchModal = ({visible, onClose, onSave}) => {
  // Keyboard state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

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
    setIsKeyboardVisible(false);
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
      style={InvoicesModalStyles.modernDropdownTrigger}
      onPress={() => setOpen(!isOpen)}
      activeOpacity={0.7}>
      <Text style={InvoicesModalStyles.modernDropdownText}>
        {selectedValue}
      </Text>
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
    <View style={InvoicesModalStyles.smallInput}>
      <Text style={InvoicesModalStyles.label}>{label}</Text>
      <View style={InvoicesModalStyles.qtyUnitBox}>
        <TextInput
          style={InvoicesModalStyles.qtyInput}
          placeholder={placeholder}
          placeholderTextColor="#8F939E"
          keyboardType="numeric"
          value={value}
          onChangeText={onChange}
        />
        <View style={InvoicesModalStyles.verticalDivider} />
        {renderDropdownTrigger(selectedValue, isOpen, setOpen)}
      </View>
      {isOpen && (
        <View style={InvoicesModalStyles.modernDropdownMenu}>
          {dropdownItems.map((item, idx) => (
            <TouchableOpacity
              key={item + idx}
              style={InvoicesModalStyles.modernDropdownItem}
              onPress={() => {
                onSelect(item);
                setOpen(false);
              }}
              activeOpacity={0.6}>
              <Text
                style={[
                  InvoicesModalStyles.modernDropdownItemText,
                  selectedValue === item &&
                    InvoicesModalStyles.modernDropdownItemTextSelected,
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
    <CustomAnimatedModal
      visible={visible}
      onClose={onClose}
      title="Add Dispatch Items"
      scrollable={false}
      maxHeight={isKeyboardVisible ? '90%' : '60%'}
      statusBarTranslucent={true}>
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
          {/* Product Search */}
          <View>
            <Text style={InvoicesModalStyles.label}>Product Name</Text>
            <View style={InvoicesModalStyles.inputWithIcon}>
              <Icon
                name="search"
                size={20}
                style={InvoicesModalStyles.iconLeft}
              />
              <TextInput
                value={productSearchQuery}
                placeholder="Search Product"
                placeholderTextColor="#8F939E"
                style={[InvoicesModalStyles.input1, {paddingLeft: 24}]}
                onChangeText={handleProductSearch}
              />
            </View>
            {isProductDropdownOpen && filteredProducts.length > 0 && (
              <View style={InvoicesModalStyles.dropdownList}>
                {filteredProducts.map((p, i) => (
                  <TouchableOpacity
                    key={p + i}
                    style={InvoicesModalStyles.dropdownItem}
                    onPress={() => selectProduct(p)}
                    activeOpacity={0.6}>
                    <Text style={InvoicesModalStyles.dropdownText}>
                      {p}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* QTY & Unit / Unit Price & Currency */}
          <View style={InvoicesModalStyles.row}>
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
          <View style={InvoicesModalStyles.formGroup}>
            <Text style={InvoicesModalStyles.label}>
              Narration/Notes
            </Text>
            <TextInput
              style={[InvoicesModalStyles.input, {height: 100, textAlignVertical: 'top', paddingTop: 12}]}
              multiline
              placeholder="Enter Notes"
              placeholderTextColor="#8F939E"
              value={narration}
              onChangeText={setNarration}
            />
          </View>
          <View style={styles.bottomSpacer} />
        </ScrollView>

        {!isKeyboardVisible && (
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={handleSave}>
            <Text style={styles.primaryButtonText}>Save</Text>
          </TouchableOpacity>
        )}
      </KeyboardAvoidingView>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  // All common styles moved to InvoicesModalStyles.js
  // Only unique DispatchModal-specific styles remain below

  // Unique styles for DispatchModal only
  field: {
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: '#07624C',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 4,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  keyboardPadding: {
    paddingBottom: Platform.OS === 'ios' ? 180 : 1,
  },
  bottomSpacer: {
    height: 1,
  },
});

export default AddDispatchModal;
