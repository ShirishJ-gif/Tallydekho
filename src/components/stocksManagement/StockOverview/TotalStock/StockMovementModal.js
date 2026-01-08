import React, {useState, useCallback, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Platform,
  Keyboard,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';
import CustomAnimatedModal from '../../../common/CustomAnimatedModal';
import ModalStyles from '../../../../utils/ModalStyles';
import useKeyboardVisibility from '../../../../hooks/useKeyboardVisibility';
import {useInputNavigation} from './Components/inputNavigation';

const StockMovementModal = ({visible, onClose, onTransfer, item}) => {
  const [sourceRack, setSourceRack] = useState('');
  const [destinationRack, setDestinationRack] = useState('');
  const [onHandQty, setOnHandQty] = useState('');
  const [batchSerial, setBatchSerial] = useState('');
  const [transferQty, setTransferQty] = useState('');
  const [narration, setNarration] = useState('');
  const [transferState, setTransferState] = useState('transfer'); // 'transfer', 'transferring', 'transferred'

  // Keyboard and scroll management
  const isKeyboardVisible = useKeyboardVisibility();
  const scrollViewRef = useRef(null);

  // Field names in order (text inputs only)
  const fieldNames = [
    'onHandQty',
    'batchSerial',
    'transferQty',
    'narration',
  ];

  // Use common input navigation hook
  const {
    getInputRef,
    getContainerRef,
    handleInputFocus,
    handleContainerLayout,
    clearInputRefs,
    getKeyboardType,
    handleSubmitEditing,
  } = useInputNavigation(fieldNames.length, scrollViewRef);

  // Dropdown states
  const [showSourceRackDropdown, setShowSourceRackDropdown] = useState(false);
  const [showDestinationRackDropdown, setShowDestinationRackDropdown] =
    useState(false);
  const [showSourceWarehouseDropdown, setShowSourceWarehouseDropdown] =
    useState(false);
  const [
    showDestinationWarehouseDropdown,
    setShowDestinationWarehouseDropdown,
  ] = useState(false);

  // Dummy data for dropdowns
  const rackOptions = ['Rack A-01', 'Rack A-02', 'Rack A-03', 'Rack A-04'];
  const warehouseOptions = [
    'Deltamas Logistics Center',
    'Main Warehouse',
    'Secondary Storage',
    'Regional Hub',
  ];

  const handleTransfer = useCallback(async () => {
    setTransferState('transferring');

    // Simulate API call
    setTimeout(() => {
      setTransferState('transferred');

      const transferData = {
        item,
        sourceRack,
        destinationRack,
        transferQty,
        narration,
      };

      // Keep transferred state visible for 1.5 seconds, then transfer (parent will close with animation)
      setTimeout(() => {
        console.log('Transfer initiated:', transferData);
        onTransfer(); // Parent will close modal, triggering animation
        
        // Clear all fields immediately
        setSourceRack('');
        setDestinationRack('');
        setOnHandQty('');
        setBatchSerial('');
        setTransferQty('');
        setNarration('');
        setShowSourceRackDropdown(false);
        setShowDestinationRackDropdown(false);
        setShowSourceWarehouseDropdown(false);
        setShowDestinationWarehouseDropdown(false);
        
        // Clear all input refs
        clearInputRefs();
        
        // Reset state after a delay to allow animation to complete
        setTimeout(() => {
          setTransferState('transfer');
        }, 300);
      }, 1500);
    }, 1500);
  }, [
    item,
    sourceRack,
    destinationRack,
    transferQty,
    narration,
    onTransfer,
    onClose,
  ]);

  const handleClose = useCallback(() => {
    if (transferState !== 'transferring') {
      setTransferState('transfer');
      setSourceRack('');
      setDestinationRack('');
      setOnHandQty('');
      setBatchSerial('');
      setTransferQty('');
      setNarration('');
      onClose();
    }
  }, [onClose, transferState]);

  // Dropdown handlers
  const handleRackSelect = useCallback((rack, isSource = true) => {
    if (isSource) {
      setSourceRack(rack);
      setShowSourceRackDropdown(false);
    } else {
      setDestinationRack(rack);
      setShowDestinationRackDropdown(false);
    }
  }, []);

  const handleWarehouseSelect = useCallback((warehouse, isSource = true) => {
    if (isSource) {
      setShowSourceWarehouseDropdown(false);
    } else {
      setShowDestinationWarehouseDropdown(false);
    }
  }, []);

  // Don't render modal if no item (prevents flash of empty content)
  if (!item && !visible) return null;

  return (
    <CustomAnimatedModal
      visible={visible && !!item}
      onClose={handleClose}
      showCloseButton={false}
      scrollable={true}
      maxHeight={isKeyboardVisible ? '92%' : '90%'}
      statusBarTranslucent={true}
      animationDuration={300}>
      {/* Header */}
      <View style={ModalStyles.header}>
        <Text style={ModalStyles.headerTitle}>Stock Transfer</Text>
        <TouchableOpacity
          style={ModalStyles.closeButton}
          onPress={handleClose}
          disabled={transferState === 'transferring'}>
          <Feather name="x" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={ModalStyles.content}
        contentContainerStyle={ModalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        nestedScrollEnabled={true}
        scrollEnabled={
          !showSourceRackDropdown &&
          !showDestinationRackDropdown &&
          !showSourceWarehouseDropdown &&
          !showDestinationWarehouseDropdown
        }
        bounces={true}
        scrollEventThrottle={32}>
            {/* Item Information Card */}
            {item && (
              <View style={ModalStyles.itemCard}>
                <View style={ModalStyles.itemInfo}>
                  <View style={ModalStyles.itemIcon}>
                    <Feather name="box" size={20} color="#16C47F" />
                  </View>
                  <View style={ModalStyles.itemDetails}>
                    <Text style={ModalStyles.itemName}>{item.name}</Text>
                    <Text style={ModalStyles.itemId}>{item.productId}</Text>
                  </View>
                </View>
                <View style={ModalStyles.itemStatus}>
                  <Text
                    style={[ModalStyles.statusText, {color: item.statusColor}]}>
                    ▲ {item.status}
                  </Text>
                  <Text style={ModalStyles.stockQty}>12 Stock</Text>
                </View>
              </View>
            )}

            {/* Source Details */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Warehouse</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowSourceWarehouseDropdown(!showSourceWarehouseDropdown)
                  }>
                  <View style={{flexDirection:'row'}}>
                    <Feather
                      name="home"
                      size={16}
                      color="#666"
                      style={styles.fieldIcon}
                    />
                    <Text style={ModalStyles.dropdownText}>
                      Deltamas Logistics Center
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceWarehouseDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          ModalStyles.dropdownItem,
                          index === warehouseOptions.length - 1 && ModalStyles.lastDropdownOption,
                        ]}
                        onPress={() => handleWarehouseSelect(warehouse, true)}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {warehouse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>Source Rack</Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowSourceRackDropdown(!showSourceRackDropdown)
                  }>
                  <Text
                    style={[
                      ModalStyles.dropdownText,
                      !sourceRack && ModalStyles.placeholderText,
                    ]}>
                    {sourceRack || 'Select rack'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showSourceRackDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {rackOptions.map((rack, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          ModalStyles.dropdownItem,
                          index === rackOptions.length - 1 && ModalStyles.lastDropdownOption,
                        ]}
                        onPress={() => handleRackSelect(rack, true)}>
                        <Text style={ModalStyles.dropdownItemText}>{rack}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.rowGroup}>
                <View 
                  style={ModalStyles.halfInputGroup}
                  ref={getContainerRef(0)}
                  onLayout={e => handleContainerLayout(0, e)}>
                  <Text style={ModalStyles.inputLabel}>On-hand Qty</Text>
                  <TextInput
                    ref={getInputRef(0)}
                    style={ModalStyles.textInput}
                    value={onHandQty}
                    onChangeText={setOnHandQty}
                    keyboardType={getKeyboardType('numeric')}
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onSubmitEditing={() => handleSubmitEditing(0, 1, 'next')}
                    onFocus={() => handleInputFocus(0)}
                  />
                </View>

                <View 
                  style={ModalStyles.halfInputGroup}
                  ref={getContainerRef(1)}
                  onLayout={e => handleContainerLayout(1, e)}>
                  <Text style={ModalStyles.inputLabel}>
                    Batch / Serial Picker
                  </Text>
                  <TextInput
                    ref={getInputRef(1)}
                    style={ModalStyles.textInput}
                    value={batchSerial}
                    onChangeText={setBatchSerial}
                    placeholder="Enter batch no."
                    placeholderTextColor="#8F939E"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onSubmitEditing={() => handleSubmitEditing(1, 2, 'next')}
                    onFocus={() => handleInputFocus(1)}
                  />
                </View>
              </View>
            </View>

            {/* Destination Details */}
            <View style={ModalStyles.section}>
              <View style={ModalStyles.inputGroup}>
                <Text style={ModalStyles.inputLabel}>
                  Destination Warehouse (required)
                </Text>
                <TouchableOpacity
                  style={ModalStyles.dropdownField}
                  onPress={() =>
                    setShowDestinationWarehouseDropdown(
                      !showDestinationWarehouseDropdown,
                    )
                  }>
                  <Text style={ModalStyles.dropdownText}>
                    Deltamas Logistics Center
                  </Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </TouchableOpacity>

                {showDestinationWarehouseDropdown && (
                  <View style={ModalStyles.dropdownList}>
                    {warehouseOptions.map((warehouse, index) => (
                      <TouchableOpacity
                        key={index}
                        style={[
                          ModalStyles.dropdownItem,
                          index === warehouseOptions.length - 1 && ModalStyles.lastDropdownOption,
                        ]}
                        onPress={() => handleWarehouseSelect(warehouse, false)}>
                        <Text style={ModalStyles.dropdownItemText}>
                          {warehouse}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              <View style={ModalStyles.rowGroup}>
                <View style={ModalStyles.halfInputGroup}>
                  <Text style={ModalStyles.inputLabel}>Destination Rack</Text>
                  <TouchableOpacity
                    style={ModalStyles.dropdownField}
                    onPress={() =>
                      setShowDestinationRackDropdown(
                        !showDestinationRackDropdown,
                      )
                    }>
                    <Text
                      style={[
                        ModalStyles.dropdownText,
                        !destinationRack && ModalStyles.placeholderText,
                      ]}>
                      {destinationRack || 'Select rack'}
                    </Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </TouchableOpacity>

                  {showDestinationRackDropdown && (
                    <View style={ModalStyles.dropdownList}>
                      {rackOptions.map((rack, index) => (
                        <TouchableOpacity
                          key={index}
                          style={[
                            ModalStyles.dropdownItem,
                            index === rackOptions.length - 1 && ModalStyles.lastDropdownOption,
                          ]}
                          onPress={() => handleRackSelect(rack, false)}>
                          <Text style={ModalStyles.dropdownItemText}>
                            {rack}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View 
                  style={ModalStyles.halfInputGroup}
                  ref={getContainerRef(2)}
                  onLayout={e => handleContainerLayout(2, e)}>
                  <Text style={ModalStyles.inputLabel}>
                    Quantity to Transfer (required)
                  </Text>
                  <TextInput
                    ref={getInputRef(2)}
                    style={ModalStyles.textInput}
                    value={transferQty}
                    onChangeText={setTransferQty}
                    keyboardType={getKeyboardType('numeric')}
                    placeholder="Enter quantity"
                    placeholderTextColor="#8F939E"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onSubmitEditing={() => handleSubmitEditing(2, 3, 'next')}
                    onFocus={() => handleInputFocus(2)}
                  />
                </View>
              </View>
            </View>

            {/* Narration */}
            <View 
              style={ModalStyles.section}
              ref={getContainerRef(3)}
              onLayout={e => handleContainerLayout(3, e)}>
              <Text style={ModalStyles.inputLabel}>Narration</Text>
              <TextInput
                ref={getInputRef(3)}
                style={[ModalStyles.textInput, ModalStyles.narrationInput]}
                value={narration}
                onChangeText={setNarration}
                multiline
                numberOfLines={3}
                placeholder="Enter transfer notes..."
                placeholderTextColor="#8F939E"
                returnKeyType="done"
                blurOnSubmit={true}
                onSubmitEditing={() => handleSubmitEditing(3, null, 'done')}
                onFocus={() => handleInputFocus(3)}
              />
            </View>
      </ScrollView>

      {/* Transfer Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.transferButton,
            transferState === 'transferring' && styles.transferringButton,
            transferState === 'transferred' && styles.transferredButton,
          ]}
          onPress={handleTransfer}
          disabled={transferState === 'transferring'}>
          {transferState === 'transferring' ? (
            <>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={styles.transferButtonText}>Transferring...</Text>
            </>
          ) : transferState === 'transferred' ? (
            <>
              <Icon name="check" size={16} color={Colors.white} />
              <Text style={styles.transferButtonText}>Transferred</Text>
            </>
          ) : (
            <Text style={styles.transferButtonText}>Transfer</Text>
          )}
        </TouchableOpacity>
      </View>
    </CustomAnimatedModal>
  );
};

const styles = StyleSheet.create({
  fieldIcon: {
    marginRight: 8,
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  transferButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#07624C',
    gap: 8,
  },
  transferringButton: {
    backgroundColor: '#059669',
  },
  transferredButton: {
    backgroundColor: '#059669',
  },
  transferButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StockMovementModal;
