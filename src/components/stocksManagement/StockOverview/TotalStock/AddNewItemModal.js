import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import ModalStyles from '../../../../utils/ModalStyles';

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
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'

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

  const handleSave = useCallback(async () => {
    setSaveState('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveState('saved');

      const newItemData = {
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
      };

      // Keep saved state visible for 1.5 seconds, then save (parent will close with animation)
      setTimeout(() => {
        console.log('New item data:', newItemData);
        onSave(); // Parent will close modal, triggering animation
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setSaveState('save');
          // Reset form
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
        }, 300);
      }, 1500);
    }, 1500);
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

  const handleClose = useCallback(() => {
    if (saveState !== 'saving') {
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
      setSaveState('save');
      onClose();
    }
  }, [onClose, saveState]);

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      statusBarTranslucent={true}>
      {/* Header */}
      <View style={ModalStyles.header}>
        <Text style={ModalStyles.headerTitle}>Add New Item</Text>
        <TouchableOpacity
          style={ModalStyles.closeButton}
          onPress={handleClose}
          disabled={saveState === 'saving'}>
          <Feather name="x" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={ModalStyles.content}
        contentContainerStyle={ModalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        bounces={true}
        scrollEventThrottle={32}>
            {/* Group */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Group</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() => setShowGroupDropdown(!showGroupDropdown)}>
                  <Text
                    style={[
                      ModalStyles.dropdownText,
                      !group && ModalStyles.placeholderText,
                    ]}>
                    {group || 'Select group'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showGroupDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {groupOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={ModalStyles.dropdownItem}
                        onPress={() => {
                          setGroup(option);
                          setShowGroupDropdown(false);
                        }}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Product Name */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>
                  Product name <Text style={ModalStyles.required}>*</Text>
                </Text>
                <TextInput
                  style={ModalStyles.textInput}
                  value={productName}
                  onChangeText={setProductName}
                  placeholder="Enter product name"
                  placeholderTextColor="#8F939E"
                />
              </View>
            </View>

            {/* Unit of Measure and Tax Rate in same row */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Unit of measure <Text style={ModalStyles.required}>*</Text>
                  </Text>
                  <TouchableOpacity
                    style={ModalStyles.dropdownField}
                    onPress={() => setShowUnitDropdown(!showUnitDropdown)}>
                    <Text
                      style={[
                        ModalStyles.dropdownText,
                        !unitOfMeasure && ModalStyles.placeholderText,
                      ]}>
                      {unitOfMeasure || 'Select unit'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showUnitDropdown && (
                    <View style={ModalStyles.dropdownList}>
                      {unitOptions.map((option, index) => (
                        <TouchableOpacity
                          key={index}
                          style={ModalStyles.dropdownItem}
                          onPress={() => {
                            setUnitOfMeasure(option);
                            setShowUnitDropdown(false);
                          }}>
                          <Text style={ModalStyles.dropdownItemText}>
                            {option}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View style={[ModalStyles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={ModalStyles.inputLabel}>Tax rate</Text>
                  <TouchableOpacity
                    style={ModalStyles.dropdownField}
                    onPress={() => setShowTaxDropdown(!showTaxDropdown)}>
                    <Text
                      style={[
                        ModalStyles.dropdownText,
                        !taxRate && ModalStyles.placeholderText,
                      ]}>
                      {taxRate || 'Select tax rate'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showTaxDropdown && (
                    <View style={ModalStyles.dropdownList}>
                      {taxOptions.map((option, index) => (
                        <TouchableOpacity
                          key={index}
                          style={ModalStyles.dropdownItem}
                          onPress={() => {
                            setTaxRate(option);
                            setShowTaxDropdown(false);
                          }}>
                          <Text style={ModalStyles.dropdownItemText}>
                            {option}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Purchase Price */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Purchase Price</Text>
                <View style={ModalStyles.priceContainer}>
                  <TextInput
                    style={ModalStyles.priceInput}
                    value={purchasePrice}
                    onChangeText={setPurchasePrice}
                    placeholder="Enter price"
                    placeholderTextColor="#8F939E"
                    keyboardType="numeric"
                  />
                  <View style={ModalStyles.currencyLabel}>
                    <Text style={ModalStyles.currencyText}>INR</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Warehouse Placement */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Warehouse Placement</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowWarehouseDropdown(!showWarehouseDropdown)
                  }>
                  <Text style={ModalStyles.dropdownText}>
                    {warehousePlacement}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showWarehouseDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {warehouseOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={ModalStyles.dropdownItem}
                        onPress={() => {
                          setWarehousePlacement(option);
                          setShowWarehouseDropdown(false);
                        }}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            {/* Quantity and Default Sale Price in same row */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>Quantity</Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={quantity}
                    onChangeText={setQuantity}
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                    keyboardType="numeric"
                  />
                </View>
                <View style={[ModalStyles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={ModalStyles.inputLabel}>Default Sale Price</Text>
                  <View style={ModalStyles.priceContainer}>
                    <TextInput
                      style={ModalStyles.priceInput}
                      value={defaultSalePrice}
                      onChangeText={setDefaultSalePrice}
                      placeholder="Enter sale price"
                      placeholderTextColor="#8F939E"
                      keyboardType="numeric"
                    />
                    <View style={ModalStyles.currencyLabel}>
                      <Text style={ModalStyles.currencyText}>INR</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Expiry Date and Batch Number in same row */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>Expiry Date</Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={expiryDate}
                    onChangeText={setExpiryDate}
                    placeholder="DD/MM/YYYY"
                    placeholderTextColor="#8F939E"
                  />
                </View>
                <View style={[ModalStyles.halfInputGroup, {marginRight: 0}]}>
                  <Text style={ModalStyles.inputLabel}>Batch Number</Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={batchNumber}
                    onChangeText={setBatchNumber}
                    placeholder="Enter batch number"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Generate Barcode Toggle */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Generate Barcode</Text>
                <TouchableOpacity
                  style={[
                    ModalStyles.toggleSwitch,
                    generateBarcode && ModalStyles.toggleActive,
                  ]}
                  onPress={() => setGenerateBarcode(!generateBarcode)}>
                  <View
                    style={[
                      ModalStyles.toggleHandle,
                      generateBarcode && ModalStyles.toggleHandleActive,
                    ]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Checkboxes in same row with simple gaps */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <View style={ModalStyles.checkboxRowGroup}>
                  <TouchableOpacity
                    style={ModalStyles.checkboxRow}
                    onPress={() => setItemNameChecked(!itemNameChecked)}>
                    <View
                      style={[
                        ModalStyles.checkbox,
                        itemNameChecked && ModalStyles.checkboxChecked,
                      ]}>
                      {itemNameChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={ModalStyles.checkboxLabel}>Item Name</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={ModalStyles.checkboxRow}
                    onPress={() => setSkuChecked(!skuChecked)}>
                    <View
                      style={[
                        ModalStyles.checkbox,
                        skuChecked && ModalStyles.checkboxChecked,
                      ]}>
                      {skuChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={ModalStyles.checkboxLabel}>SKU</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={ModalStyles.checkboxRow}
                    onPress={() => setSalePriceChecked(!salePriceChecked)}>
                    <View
                      style={[
                        ModalStyles.checkbox,
                        salePriceChecked && ModalStyles.checkboxChecked,
                      ]}>
                      {salePriceChecked && (
                        <Feather name="check" size={16} color="#FFF" />
                      )}
                    </View>
                    <Text style={ModalStyles.checkboxLabel}>Sale Price</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.saveButton,
            saveState === 'saving' && styles.savingButton,
            saveState === 'saved' && styles.savedButton,
          ]}
          onPress={handleSave}
          disabled={saveState === 'saving'}>
          {saveState === 'saving' ? (
            <>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={styles.saveButtonText}>Saving...</Text>
            </>
          ) : saveState === 'saved' ? (
            <>
              <Icon name="check" size={16} color={Colors.white} />
              <Text style={styles.saveButtonText}>Saved</Text>
            </>
          ) : (
            <Text style={styles.saveButtonText}>Save</Text>
          )}
        </TouchableOpacity>
      </View>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#07624C',
    gap: 8,
  },
  savingButton: {
    backgroundColor: '#059669',
  },
  savedButton: {
    backgroundColor: '#059669',
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddNewItemModal;
