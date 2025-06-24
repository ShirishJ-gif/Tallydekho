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
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';
import CustomSwitch from '../common/CustomSwitch';
import CustomBottomButton from '../common/BottomButton';

const AddProductModal = ({
  visible,
  onClose,
  header = 'Add product',
  showBarcodeAbove = true,
  showBarcodeBelow = false,
}) => {
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('KG');
  const [unitPrice, setUnitPrice] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [discount, setDiscount] = useState('');
  const [isFlatDiscount, setIsFlatDiscount] = useState(true);
  const [subtotal, setSubtotal] = useState('125,000');
  // const [searchQuery, setSearchQuery] = useState('');

  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [isWarehouseDropdownVisible, setWarehouseDropdownVisible] =
    useState(false);

  const warehouseList = [
    'Deltamas Logistics Center',
    'Alpha Distribution Hub',
    'MegaCorp Warehouse',
    'QuickShip Depot',
    'City Central Storage',
  ];

  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  const units = ['KG', 'Litre', 'Box'];
  const currencies = ['INR', 'USD', 'EUR'];

  const [productSearch, setProductSearch] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showProductDropdown, setShowProductDropdown] = useState(false);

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
  ];

  const calculateSubtotal = () => {
    const qtyNum = parseFloat(qty) || 0;
    const priceNum = parseFloat(unitPrice) || 0;
    const discountNum = parseFloat(discount) || 0;
    const tax = 5000; // static for now

    let subtotalValue = qtyNum * priceNum;

    if (!isFlatDiscount) {
      subtotalValue -= (subtotalValue * discountNum) / 100;
    } else {
      subtotalValue -= discountNum;
    }

    subtotalValue += tax;
    return `₹${subtotalValue.toFixed(2)}`;
  };

  const renderDropdown = (
    items,
    selectedValue,
    onSelect,
    showDropdown,
    setShowDropdown,
  ) => (
    <TouchableOpacity
      style={styles.modernDropdownTrigger}
      onPress={() => setShowDropdown(!showDropdown)}
      activeOpacity={0.7}>
      <Text style={styles.modernDropdownText}>{selectedValue}</Text>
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
        <View style={styles.modernDropdownMenu}>
          {dropdownItems.map((item, index) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.modernDropdownItem,
                index !== dropdownItems.length - 1 &&
                  styles.modernDropdownItemBorder,
              ]}
              onPress={() => {
                onDropdownSelect(item);
                setShowDropdown(false);
              }}
              activeOpacity={0.6}>
              <Text
                style={[
                  styles.modernDropdownItemText,
                  selectedDropdown === item &&
                    styles.modernDropdownItemTextSelected,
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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <View style={styles.modal}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.header}>{header}</Text>
              <TouchableOpacity onPress={onClose}>
                <Icon name="close" color={'#6F7C97'} size={26} />
              </TouchableOpacity>
            </View>
            <Text style={styles.subtext}>Fill The Form For Information</Text>

            {showBarcodeAbove && (
              <TouchableOpacity style={styles.barcodeBtn}>
                <Text style={styles.scanText}>Scan Barcode</Text>
                <Icon name="scan" size={20} />
              </TouchableOpacity>
            )}

            <Text style={styles.label}>Warehouse</Text>
            <TouchableOpacity
              onPress={() => setWarehouseDropdownVisible(prev => !prev)}
              activeOpacity={0.8}>
              <View style={styles.inputWithIcon}>
                <Icon name="home-outline" size={20} style={styles.iconLeft} />
                <TextInput
                  value={selectedWarehouse}
                  placeholder="Select Warehouse"
                  style={[styles.input1, {paddingLeft: 24, paddingRight: 30}]}
                  placeholderTextColor="#8F939E"
                  editable={false} // disables manual typing
                  pointerEvents="none" // prevents keyboard pop-up
                />
                <Icon name="chevron-down" size={20} style={styles.iconRight} />
              </View>
            </TouchableOpacity>

            {isWarehouseDropdownVisible && (
              <View style={styles.dropdownList}>
                {warehouseList.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSelectedWarehouse(item);
                      setWarehouseDropdownVisible(false);
                    }}
                    style={styles.dropdownItem}>
                    <Text style={styles.dropdownText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View>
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

              {/* Search Suggestions Dropdown */}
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
                      <Text style={styles.dropdownText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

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

            <Text style={styles.label}>Discounts</Text>
            <View style={styles.discountRow}>
              <TextInput
                style={[styles.input1, {flex: 1}]}
                keyboardType="numeric"
                placeholder="20"
                placeholderTextColor="#8F939E"
                value={discount}
                onChangeText={setDiscount}
              />
              <View style={styles.discountDivider} />
              <Text style={styles.percentText}>%</Text>
              <CustomSwitch
                value={isFlatDiscount}
                onValueChange={setIsFlatDiscount}
              />
              <Text style={styles.discountLabel}>
                {isFlatDiscount ? 'Flat' : 'Percentage'}
              </Text>
            </View>

            <Text style={styles.label}>Tax</Text>
            <TextInput
              placeholder="GST ₹5,000 18% INR6000.00"
              style={styles.input}
              placeholderTextColor="#999"
            />

            <View style={styles.subtotalRow}>
              <Text style={styles.label2}>Subtotal</Text>
              <Text style={styles.subtotalValue}>{subtotal}</Text>
            </View>

            {showBarcodeBelow && (
              <TouchableOpacity style={styles.barcodeBtn}>
                <Text style={styles.scanText}>Scan Barcode</Text>
                <Icon name="scan" size={20} />
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
      <CustomBottomButton
        onPress={onClose}
        buttonText="Save & Use"
        buttonColor="#07624C"
        textColor="#FFFFFF"
        showSecondButton={true}
        secondButtonText="Save"
        onSecondPress={() => {
          const newSubtotal = calculateSubtotal();
          setSubtotal(newSubtotal);
        }}
      />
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
    paddingBottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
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
  input1: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
  iconRight: {
    position: 'absolute',
    right: 12,
    color: '#888',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
    borderColor: '#E5E7EB',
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
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 1000,
    overflow: 'hidden',
  },
  modernDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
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
  barcodeBtn: {
    backgroundColor: '#E8EFF6',
    padding: 12,
    marginVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scanText: {
    fontWeight: '600',
    fontSize: 14,
    color: '#000',
    marginRight: 10,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  discountDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#ccc',
    marginHorizontal: 8,
  },
  percentText: {
    color: '#8F939E',
    marginHorizontal: 4,
  },
  discountLabel: {
    marginLeft: 6,
    color: '#8F939E',
  },
  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  label2: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8F939E',
    padding: 10,
  },
  subtotalValue: {
    color: '#0A8F52',
    fontWeight: 'bold',
    fontSize: 14,
    padding: 10,
  },
  dropdownList: {
    backgroundColor: '#fff',
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 4,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    color: '#333',
    fontSize: 14,
  },
});

export default AddProductModal;
