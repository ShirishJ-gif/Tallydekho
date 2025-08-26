import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const AddNewItemModal = ({visible, onClose, onSave}) => {
  const [group, setGroup] = useState('');
  const [productName, setProductName] = useState('');
  const [unitOfMeasure, setUnitOfMeasure] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [warehousePlacement, setWarehousePlacement] = useState(
    'Deltamas Logistics Center',
  );
  const [quantity, setQuantity] = useState('');
  const [defaultSalePrice, setDefaultSalePrice] = useState('');
  const [expiryDate, setExpiryDate] = useState('01/02/2025');
  const [batchNumber, setBatchNumber] = useState('');
  const [generateBarcode, setGenerateBarcode] = useState(true);
  const [itemNameChecked, setItemNameChecked] = useState(true);
  const [skuChecked, setSkuChecked] = useState(false);
  const [salePriceChecked, setSalePriceChecked] = useState(false);

  // Dropdown states
  const [showGroupDropdown, setShowGroupDropdown] = useState(false);
  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showTaxDropdown, setShowTaxDropdown] = useState(false);
  const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);

  // Dummy data for dropdowns
  const groupOptions = ['Electronics', 'Clothing', 'Books', 'Home & Garden'];
  const unitOptions = ['Pieces', 'Kg', 'Liters', 'Meters'];
  const taxOptions = ['0%', '5%', '18%', '28%'];
  const warehouseOptions = [
    'Deltamas Logistics Center',
    'Main Warehouse',
    'Secondary Storage',
    'Regional Hub',
  ];

  const handleSave = useCallback(() => {
    // Handle save logic here
    console.log('New item data:', {
      group,
      productName,
      unitOfMeasure,
      taxRate,
      purchasePrice,
      warehousePlacement,
      quantity,
      defaultSalePrice,
      expiryDate,
      batchNumber,
      generateBarcode,
      itemNameChecked,
      skuChecked,
      salePriceChecked,
    });
    onSave();
  }, [
    group,
    productName,
    unitOfMeasure,
    taxRate,
    purchasePrice,
    warehousePlacement,
    quantity,
    defaultSalePrice,
    expiryDate,
    batchNumber,
    generateBarcode,
    itemNameChecked,
    skuChecked,
    salePriceChecked,
    onSave,
  ]);

  const handleOutsidePress = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleClose = useCallback(() => {
    // Reset form on close
    setGroup('');
    setProductName('');
    setUnitOfMeasure('');
    setTaxRate('');
    setPurchasePrice('');
    setWarehousePlacement('Deltamas Logistics Center');
    setQuantity('');
    setDefaultSalePrice('');
    setExpiryDate('01/02/2025');
    setBatchNumber('');
    setGenerateBarcode(true);
    setItemNameChecked(true);
    setSkuChecked(false);
    setSalePriceChecked(false);
    onClose();
  }, [onClose]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent={true}
      hardwareAccelerated={true}>
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleOutsidePress}>
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={() => {}}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add New Item</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
            scrollEventThrottle={16}
            removeClippedSubviews={false}
            nestedScrollEnabled={true}
            overScrollMode="never">
            {/* Group */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Group</Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() => setShowGroupDropdown(!showGroupDropdown)}>
                  <Text
                    style={[
                      styles.dropdownText,
                      !group && styles.placeholderText,
                    ]}>
                    {group || 'Select group'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showGroupDropdown && (
                  <View style={styles.dropdownList}>
                    {groupOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setGroup(option);
                          setShowGroupDropdown(false);
                        }}>
                        <Text style={styles.dropdownItemText}>{option}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Product Name */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Product name <Text style={styles.required}>*</Text>
                </Text>
                <TextInput
                  style={styles.textInput}
                  value={productName}
                  onChangeText={setProductName}
                  placeholder="Enter product name"
                  placeholderTextColor="#8F939E"
                />
              </View>
            </View>

            {/* Unit of Measure and Tax Rate in same row */}
            <View style={styles.section}>
              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>
                    Unit of measure <Text style={styles.required}>*</Text>
                  </Text>
                  <TouchableOpacity
                    style={styles.dropdownField}
                    onPress={() => setShowUnitDropdown(!showUnitDropdown)}>
                    <Text
                      style={[
                        styles.dropdownText,
                        !unitOfMeasure && styles.placeholderText,
                      ]}>
                      {unitOfMeasure || 'Select unit'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showUnitDropdown && (
                    <View style={styles.dropdownList}>
                      {unitOptions.map((option, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setUnitOfMeasure(option);
                            setShowUnitDropdown(false);
                          }}>
                          <Text style={styles.dropdownItemText}>{option}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View style={[styles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={styles.inputLabel}>Tax rate</Text>
                  <TouchableOpacity
                    style={styles.dropdownField}
                    onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
                    <Text
                      style={[
                        styles.dropdownText,
                        !taxRate && styles.placeholderText,
                      ]}>
                      {taxRate || 'Select tax rate'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showTaxDropdown && (
                    <View style={styles.dropdownList}>
                      {taxOptions.map((option, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setTaxRate(option);
                            setShowTaxDropdown(false);
                          }}>
                          <Text style={styles.dropdownItemText}>{option}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Purchase Price */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Purchase Price</Text>
                <View style={styles.priceContainer}>
                  <TextInput
                    style={styles.priceInput}
                    value={purchasePrice}
                    onChangeText={setPurchasePrice}
                    placeholder="Enter price"
                    placeholderTextColor="#8F939E"
                    keyboardType="numeric"
                  />
                  <View style={styles.currencyLabel}>
                    <Text style={styles.currencyText}>INR</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Warehouse Placement */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Warehouse Placement</Text>
                <TouchableOpacity
                  style={styles.dropdownField}
                  onPress={() =>
                    setShowWarehouseDropdown(!showWarehouseDropdown)
                  }>
                  <Text style={styles.dropdownText}>{warehousePlacement}</Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showWarehouseDropdown && (
                  <View style={styles.dropdownList}>
                    {warehouseOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setWarehousePlacement(option);
                          setShowWarehouseDropdown(false);
                        }}>
                        <Text style={styles.dropdownItemText}>{option}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Quantity and Default Sale Price in same row */}
            <View style={styles.section}>
              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Quantity</Text>
                  <TextInput
                    style={styles.textInput}
                    value={quantity}
                    onChangeText={setQuantity}
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                    keyboardType="numeric"
                  />
                </View>
                <View style={[styles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={styles.inputLabel}>Default Sale Price</Text>
                  <View style={styles.priceContainer}>
                    <TextInput
                      style={styles.priceInput}
                      value={defaultSalePrice}
                      onChangeText={setDefaultSalePrice}
                      placeholder="Enter sale price"
                      placeholderTextColor="#8F939E"
                      keyboardType="numeric"
                    />
                    <View style={styles.currencyLabel}>
                      <Text style={styles.currencyText}>INR</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Expiry Date and Batch Number in same row */}
            <View style={styles.section}>
              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Expiry Date</Text>
                  <TextInput
                    style={styles.textInput}
                    value={expiryDate}
                    onChangeText={setExpiryDate}
                    placeholder="DD/MM/YYYY"
                    placeholderTextColor="#8F939E"
                  />
                </View>
                <View style={[styles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={styles.inputLabel}>Batch Number</Text>
                  <TextInput
                    style={styles.textInput}
                    value={batchNumber}
                    onChangeText={setBatchNumber}
                    placeholder="Enter batch number"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Generate Barcode Toggle */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Generate Barcode</Text>
                <TouchableOpacity
                  style={[
                    styles.toggleSwitch,
                    generateBarcode && styles.toggleActive,
                  ]}
                  onPress={() => setGenerateBarcode(!generateBarcode)}>
                  <View
                    style={[
                      styles.toggleHandle,
                      generateBarcode && styles.toggleHandleActive,
                    ]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Checkboxes in same row with simple gaps */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <View style={styles.checkboxRowGroup}>
                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => setItemNameChecked(!itemNameChecked)}>
                    <View
                      style={[
                        styles.checkbox,
                        itemNameChecked && styles.checkboxChecked,
                      ]}>
                      {itemNameChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={styles.checkboxLabel}>Item Name</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => setSkuChecked(!skuChecked)}>
                    <View
                      style={[
                        styles.checkbox,
                        skuChecked && styles.checkboxChecked,
                      ]}>
                      {skuChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={styles.checkboxLabel}>SKU</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => setSalePriceChecked(!salePriceChecked)}>
                    <View
                      style={[
                        styles.checkbox,
                        salePriceChecked && styles.checkboxChecked,
                      ]}>
                      {salePriceChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={styles.checkboxLabel}>Sale Price</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              {/* <Feather
                name="check"
                size={20}
                color="#FFF"
                style={styles.buttonIcon}
              /> */}
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F4F5FA',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 2,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
    fontWeight: '400',
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111111',
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
  },
  dropdownField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 50,
    position: 'relative',
  },
  dropdownText: {
    fontSize: 14,
    color: '#666',
  },
  placeholderText: {
    color: '#8F939E',
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 4,
    maxHeight: 180,
    zIndex: 1000,
    elevation: 2,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#111111',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  priceInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111111',
    height: 50,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
  },
  currencyLabel: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  currencyText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  toggleSwitch: {
    width: 52,
    height: 30,
    backgroundColor: '#E0E0E0',
    borderRadius: 15,
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#16C47F',
  },
  toggleHandle: {
    width: 23,
    height: 23,
    backgroundColor: '#FFF',
    borderRadius: 13,
  },
  toggleHandleActive: {
    transform: [{translateX: 22}],
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#16C47F',
    borderColor: '#16C47F',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333',
  },
  buttonContainer: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  saveButton: {
    backgroundColor: '#07624C',
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    marginRight: 8,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  rowGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  halfInputGroup: {
    flex: 1,
    marginRight: 10,
  },
  checkboxRowGroup: {
    flexDirection: 'row',
    marginBottom: 2,
    marginTop: 6,
  },
});

export default AddNewItemModal;
