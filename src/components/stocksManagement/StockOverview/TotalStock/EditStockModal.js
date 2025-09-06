import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const EditStockModal = ({visible, onClose, product, onSave}) => {
  const [adjustmentQuantity, setAdjustmentQuantity] = useState('0');
  const [adjustmentReason, setAdjustmentReason] = useState('Damage');
  const [referenceNote, setReferenceNote] = useState('-');
  const [showReasonDropdown, setShowReasonDropdown] = useState(false);
  const [warehouse, setWarehouse] = useState('Deltamas Logistics Center');
  const [binRack, setBinRack] = useState('');
  const [batchSerial, setBatchSerial] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('0');

  const reasonOptions = ['Damage', 'Theft', 'Opening Balance', 'Count Correction'];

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

  const handleSave = () => {
    if (adjustmentQuantity === '' || adjustmentQuantity === '-') {
      Alert.alert('Error', 'Please enter a valid adjustment quantity');
      return;
    }

    const quantity = parseInt(adjustmentQuantity);
    if (isNaN(quantity)) {
      Alert.alert('Error', 'Please enter a valid adjustment quantity');
      return;
    }

    onSave({
      productId: product?.id,
      adjustmentQuantity: quantity,
      adjustmentReason,
      referenceNote: referenceNote === '-' ? '' : referenceNote,
      warehouse,
      binRack,
      batchSerial,
      currentQuantity,
    });

    // Reset form
    setAdjustmentQuantity('0');
    setAdjustmentReason('Damage');
    setReferenceNote('-');
    setWarehouse('Deltamas Logistics Center');
    setBinRack('');
    setBatchSerial('');
    setCurrentQuantity('0');
    onClose();
  };

  const handleClose = () => {
    // Reset form on close
    setAdjustmentQuantity('0');
    setAdjustmentReason('Damage');
    setReferenceNote('-');
    setWarehouse('Deltamas Logistics Center');
    setBinRack('');
    setBatchSerial('');
    setCurrentQuantity('0');
    onClose();
  };

  const handleOutsidePress = () => {
    onClose();
  };

  if (!product) return null;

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
            <Text style={styles.headerTitle}>Edit Stock</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
            scrollEventThrottle={16}>
            {/* Product Information */}
            <View style={styles.itemCard}>
              <View style={styles.itemInfo}>
                <View style={styles.itemIcon}>
                  <Feather name="package" size={20} color="#16C47F" />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{product.name}</Text>
                  <Text style={styles.itemId}>
                    {product.productId || product.id}
                  </Text>
                </View>
              </View>
              <View style={styles.itemStatus}>
                <Text
                  style={[
                    styles.statusText,
                    {color: product.statusColor || '#EF4444'},
                  ]}>
                  {product.statusIcon || '•'} {product.status || 'Low stock'}
                </Text>
                <Text style={styles.stockQty}>
                  {product.quantity || '0 items'}
                </Text>
              </View>
            </View>

            {/* Warehouse Information */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Warehouse</Text>
                <TextInput
                  style={styles.textInput}
                  value={warehouse}
                  onChangeText={setWarehouse}
                  placeholder="Enter warehouse name"
                  placeholderTextColor="#8F939E"
                />
              </View>
            </View>

            {/* Bin/Rack and Batch/Serial */}
            <View style={styles.section}>
              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Bin / Rack</Text>
                  <TextInput
                    style={styles.textInput}
                    value={binRack}
                    onChangeText={setBinRack}
                    placeholder="Enter bin/rack"
                    placeholderTextColor="#8F939E"
                  />
                </View>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>Batch / Serial Picker</Text>
                  <TextInput
                    style={styles.textInput}
                    value={batchSerial}
                    onChangeText={setBatchSerial}
                    placeholder="Enter batch/serial"
                    placeholderTextColor="#8F939E"
                  />
                </View>
              </View>
            </View>

            {/* Current On-hand Quantity */}
            <View style={styles.section}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Current On-hand Qty</Text>
                <TextInput
                  style={styles.textInput}
                  value={currentQuantity}
                  onChangeText={setCurrentQuantity}
                  placeholder="Enter current quantity"
                  placeholderTextColor="#8F939E"
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Adjustment Details */}
            <View style={styles.section}>
              {/* Adjustment Quantity and Reason in same row */}
              <View style={styles.rowGroup}>
                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>
                    Adjustment Quantity{' '}
                    <Text style={styles.required}>(required)</Text>
                  </Text>
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={decrementQuantity}
                      activeOpacity={0.7}>
                      <Feather name="minus" size={20} color="#666" />
                    </TouchableOpacity>

                    <View style={styles.quantityInputContainer}>
                      <TextInput
                        style={styles.quantityInput}
                        keyboardType="numeric"
                        value={adjustmentQuantity}
                        onChangeText={handleQuantityInputChange}
                        placeholder="0"
                        placeholderTextColor="#8F939E"
                      />
                    </View>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={incrementQuantity}
                      activeOpacity={0.7}>
                      <Feather name="plus" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.halfInputGroup}>
                  <Text style={styles.inputLabel}>
                    Adjustment Reason{' '}
                    <Text style={styles.required}>(required)</Text>
                  </Text>
                  <TouchableOpacity
                    style={styles.dropdownField}
                    onPress={() => setShowReasonDropdown(!showReasonDropdown)}
                    activeOpacity={0.7}>
                    <Text style={styles.dropdownText}>{adjustmentReason}</Text>
                    <Feather
                      name={showReasonDropdown ? 'chevron-up' : 'chevron-down'}
                      size={16}
                      color="#666"
                    />
                  </TouchableOpacity>

                  {showReasonDropdown && (
                    <View style={styles.dropdownList}>
                      {reasonOptions.map((reason, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setAdjustmentReason(reason);
                            setShowReasonDropdown(false);
                          }}>
                          <Text style={styles.dropdownItemText}>{reason}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Reference/Note */}
            <View style={styles.section}>
              <Text style={styles.inputLabel}>Reference / Note</Text>
              <TextInput
                style={[styles.textInput, styles.narrationInput]}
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
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Feather
                name="check"
                size={20}
                color="#FFF"
                style={styles.buttonIcon}
              />
              <Text style={styles.saveButtonText}>Save Adjustment</Text>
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
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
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
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  scrollContent: {
    paddingBottom: 20, // Reduced padding for better spacing
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#16C47F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemId: {
    fontSize: 12,
    color: '#666',
  },
  itemStatus: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#EF4444',
    marginBottom: 4,
  },
  stockQty: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    borderRadius: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  rowGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  halfInputGroup: {
    flex: 0.48,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 6,
  },
  required: {
    color: '#8F939E',
    fontWeight: '400',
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
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111111',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  narrationInput: {
    height: 130,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityInputContainer: {
    flex: 1,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  quantityInput: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
    textAlign: 'center',
    padding: 0,
    width: '100%',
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
  buttonContainer: {
    paddingHorizontal: 10,
    paddingVertical: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  saveButton: {
    backgroundColor: '#07624C',
    borderRadius: 12,
    paddingVertical: 16,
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
});

export default EditStockModal;
