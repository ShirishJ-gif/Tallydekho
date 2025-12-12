import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import ModalStyles from '../../../../utils/ModalStyles';

const EditStockModal = ({visible, onClose, product, onSave}) => {
  const [adjustmentQuantity, setAdjustmentQuantity] = useState('0');
  const [adjustmentReason, setAdjustmentReason] = useState('Damage');
  const [referenceNote, setReferenceNote] = useState('-');
  const [showReasonDropdown, setShowReasonDropdown] = useState(false);
  const [warehouse, setWarehouse] = useState('Deltamas Logistics Center');
  const [binRack, setBinRack] = useState('');
  const [batchSerial, setBatchSerial] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('0');
  const [saveState, setSaveState] = useState('save'); // 'save', 'saving', 'saved'

  const reasonOptions = [
    'Damage',
    'Theft',
    'Opening Balance',
    'Count Correction',
  ];

  useEffect(() => {
    if (product) {
      const qty = product.quantity
        ? product.quantity.replace(' items', '')
        : '0';
      setCurrentQuantity(qty);
    }
  }, [product]);

  const incrementQuantity = () => {
    const currentValue = parseInt(adjustmentQuantity) || 0;
    setAdjustmentQuantity(String(currentValue + 1));
  };

  const decrementQuantity = () => {
    const currentValue = parseInt(adjustmentQuantity) || 0;
    if (currentValue > 0) {
      setAdjustmentQuantity(String(currentValue - 1));
    }
  };

  const handleQuantityInputChange = text => {
    // Allow negative numbers for stock reductions
    const numericValue = text.replace(/[^0-9-]/g, '');
    if (numericValue === '' || numericValue === '-') {
      setAdjustmentQuantity(numericValue);
    } else {
      const parsedValue = parseInt(numericValue);
      if (!isNaN(parsedValue)) {
        setAdjustmentQuantity(numericValue);
      }
    }
  };

  const handleSave = async () => {
    if (adjustmentQuantity === '' || adjustmentQuantity === '-') {
      Alert.alert('Error', 'Please enter a valid adjustment quantity');
      return;
    }

    const quantity = parseInt(adjustmentQuantity);
    if (isNaN(quantity)) {
      Alert.alert('Error', 'Please enter a valid adjustment quantity');
      return;
    }

    setSaveState('saving');

    // Simulate API call
    setTimeout(() => {
      setSaveState('saved');

      const saveData = {
        productId: product?.id,
        adjustmentQuantity: quantity,
        adjustmentReason,
        referenceNote: referenceNote === '-' ? '' : referenceNote,
        warehouse,
        binRack,
        batchSerial,
        currentQuantity,
      };

      // Keep saved state visible for 1.5 seconds, then save (parent will close with animation)
      setTimeout(() => {
        onSave(saveData); // Parent will close modal, triggering animation
        // Reset form and state after a delay to allow animation to complete
        setTimeout(() => {
          setSaveState('save');
          setAdjustmentQuantity('0');
          setAdjustmentReason('Damage');
          setReferenceNote('-');
          setWarehouse('Deltamas Logistics Center');
          setBinRack('');
          setBatchSerial('');
          setCurrentQuantity('0');
        }, 300);
      }, 1500);
    }, 1500);
  };

  const handleClose = useCallback(() => {
    if (saveState !== 'saving') {
      // Reset form on close
      setAdjustmentQuantity('0');
      setAdjustmentReason('Damage');
      setReferenceNote('-');
      setWarehouse('Deltamas Logistics Center');
      setBinRack('');
      setBatchSerial('');
      setCurrentQuantity('0');
      setSaveState('save');
      onClose();
    }
  }, [onClose, saveState]);

  if (!product) return null;

  return (
    <CustomAnimatedModal
      visible={visible}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      maxHeight={'82%'}
      statusBarTranslucent={true}>
      {/* Header */}
      <View style={ModalStyles.header}>
        <Text style={ModalStyles.headerTitle}>Edit Stock</Text>
        <TouchableOpacity
          onPress={handleClose}
          style={ModalStyles.closeButton}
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
            {/* Product Information */}
            <View style={ModalStyles.itemCard}>
              <View style={ModalStyles.itemInfo}>
                <View style={ModalStyles.itemIcon}>
                  <Feather name="package" size={20} color="#16C47F" />
                </View>
                <View style={ModalStyles.itemDetails}>
                  <Text style={ModalStyles.itemName}>{product.name}</Text>
                  <Text style={ModalStyles.itemId}>
                    {product.productId || product.id}
                  </Text>
                </View>
              </View>
              <View style={ModalStyles.itemStatus}>
                <Text
                  style={[
                    ModalStyles.statusText,
                    {color: product.statusColor || '#EF4444'},
                  ]}>
                  {product.statusIcon || '•'} {product.status || 'Low stock'}
                </Text>
                <Text style={ModalStyles.stockQty}>
                  {product.quantity || '0 items'}
                </Text>
              </View>
            </View>

            {/* Warehouse Information */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Warehouse</Text>
                <TextInput
                  style={ModalStyles.textInput}
                  value={warehouse}
                  onChangeText={setWarehouse}
                  placeholder="Enter warehouse name"
                  placeholderTextColor="#8F939E"
                />
              </View>
            </View>

            {/* Bin/Rack and Batch/Serial */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>Bin / Rack</Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={binRack}
                    onChangeText={setBinRack}
                    placeholder="Enter bin/rack"
                    placeholderTextColor="#8F939E"
                  />
                </View>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Batch / Serial Picker
                  </Text>
                  <TextInput
                    style={ModalStyles.textInput}
                    value={batchSerial}
                    onChangeText={setBatchSerial}
                    placeholder="Enter batch/serial"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Current On-hand Quantity */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Current On-hand Qty</Text>
                <TextInput
                  style={ModalStyles.textInput}
                  value={currentQuantity}
                  onChangeText={setCurrentQuantity}
                  placeholder="Enter current quantity"
                  placeholderTextColor="#8F939E"
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Adjustment Details */}
            <View style={ModalStyles.section}>
              {/* Adjustment Quantity and Reason in same row */}
              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Adjustment Quantity (required)
                    {/* <Text style={ModalStyles.required}>(required)</Text> */}
                  </Text>
                  <View style={ModalStyles.quantityContainer}>
                    <TouchableOpacity
                      style={ModalStyles.quantityButton}
                      onPress={decrementQuantity}
                      activeOpacity={0.7}>
                      <Feather name="minus" size={20} color="#666" />
                    </TouchableOpacity>

                    <View style={ModalStyles.quantityInputContainer}>
                      <TextInput
                        style={ModalStyles.quantityInput}
                        keyboardType="numeric"
                        value={adjustmentQuantity}
                        onChangeText={handleQuantityInputChange}
                        placeholder="0"
                        placeholderTextColor="#8F939E"
                      />
                    </View>

                    <TouchableOpacity
                      style={ModalStyles.quantityButton}
                      onPress={incrementQuantity}
                      activeOpacity={0.7}>
                      <Feather name="plus" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>
                    Adjustment Reason (required)
                    {/* <Text style={ModalStyles.required}>(required)</Text> */}
                  </Text>
                  <TouchableOpacity
                    style={ModalStyles.dropdownField}
                    onPress={() => setShowReasonDropdown(!showReasonDropdown)}
                    activeOpacity={0.7}>
                    <Text style={ModalStyles.dropdownText}>
                      {adjustmentReason}
                    </Text>
                    <Feather
                      name={showReasonDropdown ? 'chevron-up' : 'chevron-down'}
                      size={16}
                      color="#666"
                    />
                  </TouchableOpacity>

                  {showReasonDropdown && (
                    <View style={ModalStyles.dropdownList}>
                      {reasonOptions.map((reason, index) => (
                        <TouchableOpacity
                          key={index}
                          style={ModalStyles.dropdownItem}
                          onPress={() => {
                            setAdjustmentReason(reason);
                            setShowReasonDropdown(false);
                          }}>
                          <Text style={ModalStyles.dropdownItemText}>
                            {reason}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Reference/Note */}
            <View style={ModalStyles.section}>
              <Text style={ModalStyles.inputLabel}>Reference / Note</Text>
              <TextInput
                style={[ModalStyles.textInput, ModalStyles.narrationInput]}
                value={referenceNote}
                onChangeText={setReferenceNote}
                placeholder="Enter reference or note"
                placeholderTextColor="#8F939E"
                multiline
                numberOfLines={3}
              />
            </View>
      </ScrollView>

      {/* Save Button */}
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
              <Text style={styles.saveButtonText}>Adjustment Done</Text>
            </>
          ) : (
            <Text style={styles.saveButtonText}>Save Adjustment</Text>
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

export default EditStockModal;
